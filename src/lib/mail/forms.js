// What each website form sends, how it is checked, and how its email reads.
// Field `name`s must match the names the form registers with react-hook-form.
import { SERVICE_OPTIONS, TURNOVER_OPTIONS } from "@/lib/formOptions";

const firstName = (fullName) => fullName.split(/\s+/)[0];

export const FORMS = {
  // shared/form/QuoteForm.jsx -> POST /api/contact
  quote: {
    formName: "Quick Quote form",
    heading: "New quote request",
    fields: [
      { name: "name", label: "Name", type: "text", max: 100 },
      { name: "company", label: "Company", type: "text", max: 150 },
      { name: "companyTurnover", label: "Company turnover", type: "select", options: TURNOVER_OPTIONS },
      { name: "email", label: "Email", type: "email" },
    ],
    subject: (v) => `New quote request: ${v.name} (${v.company})`,
    summary: (v) => `${v.name} from ${v.company} asked for a quote.`,
    replyName: (v) => v.name,
    success: (v) => `Thanks ${firstName(v.name)}, your quote request is with us. We'll reply within 24 hours.`,
  },

  // contact/postHero/form/Form.jsx -> POST /api/contacttwo
  contact: {
    formName: "Contact page form",
    heading: "New message from the contact page",
    fields: [
      { name: "fullname", label: "Name", type: "text", max: 100 },
      { name: "companyName", label: "Company", type: "text", max: 150 },
      { name: "email", label: "Email", type: "email" },
      { name: "serviceType", label: "Service", type: "select", options: SERVICE_OPTIONS },
      { name: "message", label: "Message", type: "multiline", max: 5000 },
    ],
    subject: (v) => `New website message from ${v.fullname} (${v.companyName})`,
    summary: (v) => `${v.fullname} from ${v.companyName} sent a message through the contact page.`,
    replyName: (v) => v.fullname,
    success: (v) => `Thanks ${firstName(v.fullname)}, your message has been sent. We'll reply within 24 hours.`,
  },

  // shared/form/GetStarted.jsx -> POST /api/getstarted
  getStarted: {
    formName: "Get Started form",
    heading: "New Get Started enquiry",
    fields: [
      { name: "email", label: "Email", type: "email" },
      { name: "message", label: "Message", type: "multiline", max: 2000 },
    ],
    subject: (v) => `New Get Started enquiry from ${v.email}`,
    summary: (v) => `${v.email} wants to get started.`,
    replyName: () => undefined,
    success: () => "Thanks, we've got your message and will be in touch within 24 hours.",
  },
};

const EMAIL_PATTERN = /^[^\s@<>"',;:\\()[\]]+@[^\s@<>"',;:\\()[\]]+\.[A-Za-z0-9-]{2,}$/;
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/**
 * Check a submitted body against a form definition.
 * @returns {{ values: Record<string, string>, errors: Record<string, string> }}
 *   `values` holds the cleaned text (select fields hold the option label).
 */
export function validateSubmission(form, body) {
  const values = {};
  const errors = {};

  for (const field of form.fields) {
    const input = body?.[field.name];
    let value = typeof input === "string" ? input.replace(CONTROL_CHARS, "") : "";
    // Only a message keeps its line breaks.
    value = field.type === "multiline" ? value.replace(/\r\n?/g, "\n").trim() : value.replace(/\s+/g, " ").trim();

    if (!value) {
      errors[field.name] = `${field.label} is required`;
      continue;
    }

    if (field.type === "email") {
      if (value.length > 254 || !EMAIL_PATTERN.test(value)) {
        errors[field.name] = "Enter a valid email address";
        continue;
      }
    } else if (field.type === "select") {
      const option = field.options.find((item) => item.value === value);
      if (!option) {
        errors[field.name] = `Choose an option for ${field.label.toLowerCase()}`;
        continue;
      }
      value = option.label;
    } else if (value.length > field.max) {
      errors[field.name] = `${field.label} must be ${field.max} characters or fewer`;
      continue;
    }

    values[field.name] = value;
  }

  return { values, errors };
}
