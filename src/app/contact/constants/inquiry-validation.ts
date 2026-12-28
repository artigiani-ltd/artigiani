export const inquiryLimits = {
  name: 120,
  email: 254,
  phone: 50,
  subject: 200,
  description: 10000,
};

export type InquiryField = keyof typeof inquiryLimits;
export const inquiryFields = Object.keys(inquiryLimits) as InquiryField[];

export function inquiryFieldError(field: InquiryField, input: unknown) {
  const value = typeof input === "string" ? input.trim() : "";
  if (
    !value ||
    value.length > inquiryLimits[field] ||
    (field !== "description" &&
      typeof input === "string" &&
      /\p{Cc}/u.test(input))
  ) {
    return `Please enter a valid ${field} (up to ${inquiryLimits[field]} characters).`;
  }
  if (field === "email") {
    const [local, domain, extra] = value.split("@");
    if (
      !local ||
      local.length > 64 ||
      !domain ||
      extra !== undefined ||
      !/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local) ||
      local.startsWith(".") ||
      local.endsWith(".") ||
      local.includes("..") ||
      !domain.includes(".") ||
      domain
        .split(".")
        .some(
          (label) =>
            !/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/.test(label),
        )
    ) {
      return "Please enter a valid email address.";
    }
  }
  if (field === "phone") {
    const digits = value.replace(/\D/g, "");
    if (
      !/^\+?[\d ()./-]+$/.test(value) ||
      digits.length < 6 ||
      digits.length > 15
    ) {
      return "Enter a phone number with 6 to 15 digits, including the country code.";
    }
  }
  return "";
}
