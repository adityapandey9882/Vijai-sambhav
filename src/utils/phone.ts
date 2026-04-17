const DEFAULT_COUNTRY_CODE = "91";
const PHONE_LOCAL_DIGIT_LIMIT = 10;

export function getPhoneLocalDigits(value: string, countryCode = DEFAULT_COUNTRY_CODE) {
  const digits = value.replace(/\D/g, "");

  if (!digits) {
    return "";
  }

  const localDigits = digits.startsWith(countryCode)
    ? digits.slice(countryCode.length)
    : digits;

  return localDigits.slice(0, PHONE_LOCAL_DIGIT_LIMIT);
}

export function formatPhoneWithCountryCode(value: string, countryCode = DEFAULT_COUNTRY_CODE) {
  const localDigits = getPhoneLocalDigits(value, countryCode);

  if (!localDigits) {
    return "";
  }

  return `+${countryCode} ${localDigits}`;
}

export function isPhoneWithTenDigits(value: string, countryCode = DEFAULT_COUNTRY_CODE) {
  return getPhoneLocalDigits(value, countryCode).length === PHONE_LOCAL_DIGIT_LIMIT;
}

export const phonePattern = "\\+91 [0-9]{10}";
