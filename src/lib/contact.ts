export const inquiryCategories = [
  "Account navigation",
  "Order information",
  "Delivery information",
  "Website or browser issue",
  "Privacy request",
  "Something else",
] as const;

export type ContactValues = {
  name: string;
  email: string;
  category: string;
  message: string;
  consent: boolean;
};

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

/** True when text contains something shaped like a real payment card number. */
function containsCardNumber(text: string): boolean {
  const candidates = text.match(/(?:\d[ -]?){14,15}\d/g) ?? [];
  return candidates.some((candidate) => {
    const digits = candidate.replace(/\D/g, "");
    if (!/^[3-6]/.test(digits)) return false;
    const sum = [...digits].reverse().reduce((total, char, index) => {
      let n = Number(char);
      if (index % 2 === 1) n = n * 2 > 9 ? n * 2 - 9 : n * 2;
      return total + n;
    }, 0);
    return sum % 10 === 0;
  });
}

/** Shared by the form and the API route so both apply the same rules. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Enter your full name.";
  else if (name.length > 100)
    errors.name = "Use 100 characters or fewer for your name.";

  if (!email) errors.email = "Enter your email address.";
  else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Enter an email address like name@example.com.";

  if (!(inquiryCategories as readonly string[]).includes(values.category))
    errors.category = "Choose a category.";

  if (message.length < 10)
    errors.message = "Describe your question in at least 10 characters.";
  else if (message.length > 2000)
    errors.message = "Keep your message to 2,000 characters or fewer.";
  else if (containsCardNumber(message))
    errors.message =
      "This looks like it includes a card number. Remove it before sending.";

  if (values.consent !== true)
    errors.consent = "Confirm that you've read the Privacy Policy.";

  return errors;
}
