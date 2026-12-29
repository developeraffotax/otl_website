// Sends mail through the Gmail API as the mailbox that owns OTL_REFRESH_TOKEN.
// Server only: never import this from a "use client" file.
import MailComposer from "nodemailer/lib/mail-composer";

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const GMAIL_URL = "https://gmail.googleapis.com/gmail/v1/users/me";
const SENDER_NAME = "Online Taxation Website";

// Thrown when the environment is not set up, so the API can log a clear reason.
export class MailConfigError extends Error {
  constructor(message) {
    super(message);
    this.name = "MailConfigError";
  }
}

function readCredentials() {
  const clientId = process.env.OTL_CLIENT_ID?.trim();
  const clientSecret = process.env.OTL_CLIENT_SECRET?.trim();
  const refreshToken = process.env.OTL_REFRESH_TOKEN?.trim();

  const missing = [
    !clientId && "OTL_CLIENT_ID",
    !clientSecret && "OTL_CLIENT_SECRET",
    !refreshToken && "OTL_REFRESH_TOKEN",
  ].filter(Boolean);

  if (missing.length > 0) {
    throw new MailConfigError(`Missing environment variable(s): ${missing.join(", ")}`);
  }
  return { clientId, clientSecret, refreshToken };
}

async function readJson(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

// What to fix in .env for the two refusals that come from a wrong credential.
// Google's own description is often just "Bad Request", which says nothing.
function credentialHint(error, refreshToken) {
  if (error === "invalid_client") {
    return " Google does not recognise OTL_CLIENT_ID with OTL_CLIENT_SECRET. Check both against the OAuth client in Google Cloud.";
  }
  if (error !== "invalid_grant") return "";

  const otherCauses = "it was issued to a different OAuth client than OTL_CLIENT_ID, or it was revoked or has expired.";
  // Refresh tokens that start with "1//" are about 100 characters long.
  if (refreshToken.length < 80) {
    return ` Google does not accept OTL_REFRESH_TOKEN. It is only ${refreshToken.length} characters long and these tokens are normally about 100, so it was probably cut off when it was copied. If not, ${otherCauses}`;
  }
  return ` Google does not accept OTL_REFRESH_TOKEN: either ${otherCauses}`;
}

// Access tokens last about an hour, so one is reused until shortly before it expires.
let cachedToken = null;

async function getAccessToken() {
  if (cachedToken && cachedToken.expiresAt > Date.now()) return cachedToken.value;

  const { clientId, clientSecret, refreshToken } = readCredentials();
  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }),
    cache: "no-store",
  });
  const data = await readJson(response);

  if (!response.ok || !data.access_token) {
    const reason = [data.error, data.error_description].filter(Boolean).join(": ").replace(/\.$/, "");
    // invalid_client and invalid_grant mean the credentials themselves are wrong or revoked.
    const ErrorType = response.status === 400 || response.status === 401 ? MailConfigError : Error;
    throw new ErrorType(
      `Google refused the token request (${response.status}) ${reason}.${credentialHint(data.error, refreshToken)}`,
    );
  }

  const lifetimeSeconds = Number(data.expires_in) || 3600;
  cachedToken = {
    value: data.access_token,
    expiresAt: Date.now() + (lifetimeSeconds - 60) * 1000,
  };
  return cachedToken.value;
}

// The address of the authorised mailbox. Looked up once and then remembered.
let cachedMailbox = null;
// A 403 means the token's scope does not cover the profile. That will not change
// while the server runs, so the lookup is not repeated on every send.
let profileRefused = null;

async function getMailboxAddress(accessToken) {
  if (cachedMailbox) return cachedMailbox;
  if (profileRefused) throw new Error(profileRefused);

  const response = await fetch(`${GMAIL_URL}/profile`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });
  const data = await readJson(response);
  if (!response.ok || !data.emailAddress) {
    const reason = `Gmail profile lookup failed (${response.status}) ${data.error?.message || ""}`;
    if (response.status === 403) profileRefused = reason;
    throw new Error(reason);
  }
  cachedMailbox = data.emailAddress;
  return cachedMailbox;
}

async function resolveAddresses(accessToken) {
  const override = process.env.OTL_MAIL_TO?.trim();
  let mailbox = null;
  try {
    mailbox = await getMailboxAddress(accessToken);
  } catch (error) {
    // A token that can only send cannot read the profile. That is fine when the
    // recipient is given explicitly: Gmail fills in the From address itself.
    if (!override) {
      throw new MailConfigError(
        `Could not read the mailbox address, so set OTL_MAIL_TO to the address that should receive enquiries. (${error.message})`,
      );
    }
  }
  return { from: mailbox, to: override || mailbox };
}

async function postMessage(accessToken, raw) {
  const response = await fetch(`${GMAIL_URL}/messages/send`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ raw }),
    cache: "no-store",
  });
  return { response, data: await readJson(response) };
}

/**
 * Send one email to the business inbox.
 * @param {{ subject: string, html: string, text: string, replyTo?: { name?: string, address: string } }} mail
 * @returns {Promise<string>} the Gmail message id
 */
export async function sendMail({ subject, html, text, replyTo }) {
  let accessToken = await getAccessToken();
  const { from, to } = await resolveAddresses(accessToken);

  // MailComposer encodes the headers and bodies, which also keeps user input
  // from adding header lines of its own.
  const message = await new MailComposer({
    from: from ? { name: SENDER_NAME, address: from } : undefined,
    to,
    replyTo,
    subject,
    html,
    text,
  })
    .compile()
    .build();
  const raw = message.toString("base64url");

  let { response, data } = await postMessage(accessToken, raw);
  if (response.status === 401) {
    // The cached token was revoked or expired early: fetch a new one and try once more.
    cachedToken = null;
    accessToken = await getAccessToken();
    ({ response, data } = await postMessage(accessToken, raw));
  }

  if (!response.ok) {
    throw new Error(`Gmail refused the message (${response.status}) ${data.error?.message || ""}`);
  }
  return data.id;
}
