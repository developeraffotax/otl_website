// Option lists shared by the forms (browser) and the enquiry API (server).
// The API only accepts a `value` from these lists and puts the `label` in the email.

export const TURNOVER_OPTIONS = [
  { value: "under_50k", label: "Under £50,000" },
  { value: "50k_150k", label: "£50,000 - £150,000" },
  { value: "150k_500k", label: "£150,000 - £500,000" },
  { value: "over_500k", label: "Over £500,000" },
];

// Values are the /Services/<slug> slugs from tempData/servicePgData.js.
export const SERVICE_OPTIONS = [
  { value: "annual-accounts", label: "Annual Accounts" },
  { value: "corporation-tax", label: "Corporation Tax" },
  { value: "self-assessment", label: "Self Assessment" },
  { value: "vat-services", label: "VAT Services" },
  { value: "bookkeeping-services", label: "Bookkeeping" },
  { value: "payroll-services", label: "Payroll" },
  { value: "company-formation", label: "Company Formation" },
  { value: "company-secretary", label: "Company Secretarial" },
  { value: "other", label: "Something else" },
];

// Hidden field that people never see. Anything typed into it marks a bot.
export const HONEYPOT_FIELD = "otl_ref";
