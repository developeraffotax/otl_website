// The notification email the business receives when a website form is submitted.
// Built with React Email. Styles are inline because email clients ignore stylesheets.
import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Row,
  Section,
  Text,
  render,
} from "react-email";

// Brand colours from src/app/globals.css.
const NAVY = "#1F3F66";
const RED = "#CE4B55";
const INK = "#1B2B3F";
const MUTED = "#5F6F84";
const LINE = "#E3E9F1";
const FONT = "Arial, Helvetica, sans-serif";

const styles = {
  body: { margin: 0, padding: "24px 12px", backgroundColor: "#EDF2F8", fontFamily: FONT },
  container: {
    width: "100%",
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: "#FFFFFF",
    border: `1px solid ${LINE}`,
    borderRadius: "12px",
    overflow: "hidden",
  },
  header: { backgroundColor: NAVY, padding: "22px 32px" },
  wordmark: { margin: 0, fontSize: "22px", lineHeight: "28px", fontWeight: 700, color: "#FFFFFF", letterSpacing: "-0.2px" },
  // A lighter tint of the brand red so it stays readable on navy.
  wordmarkAccent: { color: "#F28B93" },
  headerNote: { margin: 0, fontSize: "12px", lineHeight: "28px", color: "#C6D3E3", textAlign: "right" },
  content: { padding: "30px 32px 8px" },
  eyebrow: { margin: "0 0 8px", fontSize: "12px", lineHeight: "16px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: RED },
  heading: { margin: "0 0 10px", fontSize: "24px", lineHeight: "31px", fontWeight: 700, color: NAVY },
  summary: { margin: 0, fontSize: "15px", lineHeight: "24px", color: MUTED },
  details: { padding: "22px 32px 0" },
  detailRow: { borderTop: `1px solid ${LINE}` },
  label: { width: "34%", padding: "13px 12px 13px 0", verticalAlign: "top", fontSize: "13px", lineHeight: "20px", color: MUTED },
  value: { padding: "13px 0", verticalAlign: "top", fontSize: "15px", lineHeight: "20px", fontWeight: 700, color: INK, wordBreak: "break-word" },
  link: { color: NAVY, textDecoration: "underline" },
  messageWrap: { padding: "0 32px" },
  messageLabel: { margin: "20px 0 8px", fontSize: "13px", lineHeight: "20px", color: MUTED },
  message: {
    margin: 0,
    padding: "14px 16px",
    backgroundColor: "#F4F7FB",
    borderLeft: `3px solid ${NAVY}`,
    borderRadius: "4px",
    fontSize: "15px",
    lineHeight: "24px",
    color: INK,
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },
  action: { padding: "28px 32px 30px" },
  button: {
    backgroundColor: NAVY,
    color: "#FFFFFF",
    borderRadius: "8px",
    padding: "13px 26px",
    fontSize: "15px",
    lineHeight: "20px",
    fontWeight: 700,
    textDecoration: "none",
  },
  actionNote: { margin: "14px 0 0", fontSize: "13px", lineHeight: "20px", color: MUTED },
  rule: { margin: 0, borderColor: LINE },
  footer: { padding: "18px 32px 22px" },
  footerText: { margin: 0, fontSize: "12px", lineHeight: "19px", color: MUTED },
};

const formatDate = (date) =>
  new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Europe/London",
  }).format(date);

export default function EnquiryEmail({
  formName,
  heading,
  summary,
  fields,
  message,
  replyEmail,
  replyName,
  page,
  submittedAt,
}) {
  const replyHref = `mailto:${replyEmail}?subject=${encodeURIComponent("Re: your enquiry to Online Taxation")}`;
  const replyLabel = replyName ? `Reply to ${replyName.split(" ")[0]}` : "Reply by email";

  return (
    <Html lang="en">
      <Head />
      <Preview>{summary}</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Section style={styles.header}>
            <Row>
              <Column>
                <Text style={styles.wordmark}>
                  Online<span style={styles.wordmarkAccent}>Taxation</span>
                </Text>
              </Column>
              <Column>
                <Text style={styles.headerNote}>Website enquiry</Text>
              </Column>
            </Row>
          </Section>

          <Section style={styles.content}>
            <Text style={styles.eyebrow}>{formName}</Text>
            <Heading as="h1" style={styles.heading}>
              {heading}
            </Heading>
            <Text style={styles.summary}>{summary}</Text>
          </Section>

          <Section style={styles.details}>
            {fields.map((field) => (
              <Row key={field.label} style={styles.detailRow}>
                <Column style={styles.label}>{field.label}</Column>
                <Column style={styles.value}>
                  {field.value === replyEmail ? (
                    <Link href={`mailto:${replyEmail}`} style={styles.link}>
                      {field.value}
                    </Link>
                  ) : (
                    field.value
                  )}
                </Column>
              </Row>
            ))}
            <Hr style={styles.rule} />
          </Section>

          {message ? (
            <Section style={styles.messageWrap}>
              <Text style={styles.messageLabel}>Message</Text>
              <Text style={styles.message}>{message}</Text>
            </Section>
          ) : null}

          <Section style={styles.action}>
            <Button href={replyHref} style={styles.button}>
              {replyLabel}
            </Button>
            <Text style={styles.actionNote}>
              Or just reply to this email. Your reply goes straight to {replyEmail}.
            </Text>
          </Section>

          <Hr style={styles.rule} />
          <Section style={styles.footer}>
            <Text style={styles.footerText}>
              Sent from the {formName}
              {page ? ` on ${page}` : ""} · {formatDate(submittedAt)} (UK time)
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

// The plain-text copy is written by hand so the visitor's message keeps its line breaks.
function renderText({ formName, heading, summary, fields, message, replyEmail, page, submittedAt }) {
  return [
    heading,
    summary,
    "",
    ...fields.map((field) => `${field.label}: ${field.value}`),
    ...(message ? ["", "Message:", message] : []),
    "",
    `Reply to this email to answer ${replyEmail}.`,
    `Sent from the ${formName}${page ? ` on ${page}` : ""}, ${formatDate(submittedAt)} (UK time)`,
  ].join("\n");
}

/** Render the email as HTML plus a plain-text copy for clients that prefer it. */
export async function renderEnquiryEmail(props) {
  const html = await render(<EnquiryEmail {...props} />);
  return { html, text: renderText(props) };
}
