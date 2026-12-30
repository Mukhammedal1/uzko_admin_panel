import {
  UZ_PHONE_CODE,
  UZ_PHONE_GROUPS,
  UZ_PHONE_LENGTH,
  UZ_PHONE_PREFIX,
} from "@/constants/common/phone.constants";

export const toUzPhoneDigits = (value: string) => {
  const digits = value.replace(/\D/g, "");
  const local =
    digits.length > UZ_PHONE_LENGTH && digits.startsWith(UZ_PHONE_CODE)
      ? digits.slice(UZ_PHONE_CODE.length)
      : digits;
  return local.slice(0, UZ_PHONE_LENGTH);
};

export const formatUzPhoneDigits = (digits: string) => {
  const parts: string[] = [];
  let start = 0;
  for (const size of UZ_PHONE_GROUPS) {
    const part = digits.slice(start, start + size);
    if (!part) break;
    parts.push(part);
    start += size;
  }
  return parts.join(" ");
};

export const parseUzPhoneInput = (value: string) =>
  value.includes("@") ? "" : toUzPhoneDigits(value);

export const toUzPhoneNumber = (digits: string) =>
  `${UZ_PHONE_PREFIX}${toUzPhoneDigits(digits)}`;

export const formatUzPhoneNumber = (value: string) => {
  const digits = toUzPhoneDigits(value);
  return digits ? `${UZ_PHONE_PREFIX} ${formatUzPhoneDigits(digits)}` : value;
};
