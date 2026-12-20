/** Validation shared by the form (browser) and /api/enquiry (server). */

export const CLASS_OPTIONS = [
  "Nursery",
  "LKG",
  "UKG",
  ...Array.from({ length: 10 }, (_, i) => `Class ${i + 1}`),
];

export type Enquiry = {
  child: string;
  className: string;
  parent: string;
  mobile: string;
  email: string;
  currentSchool: string;
  question: string;
  consent: boolean;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const MAX_LENGTH = {
  child: 80,
  className: 20,
  parent: 80,
  mobile: 16,
  email: 120,
  currentSchool: 120,
  question: 600,
} as const;

/** Returns the 10-digit Indian mobile number, or "" if it is not valid. */
export function normaliseMobile(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : "";
}

/** Turns unknown input into a trimmed, length-limited enquiry. */
export function parseEnquiry(input: unknown): Enquiry {
  const source =
    typeof input === "object" && input !== null
      ? (input as Record<string, unknown>)
      : {};
  const text = (key: keyof typeof MAX_LENGTH) => {
    const value = source[key];
    return typeof value === "string"
      ? value.trim().slice(0, MAX_LENGTH[key])
      : "";
  };
  return {
    child: text("child"),
    className: text("className"),
    parent: text("parent"),
    mobile: text("mobile"),
    email: text("email"),
    currentSchool: text("currentSchool"),
    question: text("question"),
    consent: source.consent === true,
  };
}

export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (enquiry.child.trim().length < 2)
    errors.child = "Enter your child's name.";
  if (!CLASS_OPTIONS.includes(enquiry.className))
    errors.className = "Choose the class required.";
  if (enquiry.parent.trim().length < 2) errors.parent = "Enter your name.";
  if (!normaliseMobile(enquiry.mobile))
    errors.mobile =
      "Enter a 10-digit mobile number, starting with 6, 7, 8 or 9.";
  if (enquiry.email.trim() && !/^\S+@\S+\.\S+$/.test(enquiry.email.trim()))
    errors.email = "Check this email address, or leave it empty.";
  if (!enquiry.consent)
    errors.consent = "Please tick this box so the school can contact you.";
  return errors;
}

/** Label and value pairs, used in the summary and the WhatsApp message. */
export function enquirySummary(enquiry: Enquiry): [string, string][] {
  const rows: [string, string][] = [
    ["Child's name", enquiry.child],
    ["Class required", enquiry.className],
    ["Parent or guardian", enquiry.parent],
    ["Mobile", normaliseMobile(enquiry.mobile)],
    ["Email", enquiry.email],
    ["Current school", enquiry.currentSchool],
    ["Question", enquiry.question],
  ];
  return rows.filter(([, value]) => value);
}
