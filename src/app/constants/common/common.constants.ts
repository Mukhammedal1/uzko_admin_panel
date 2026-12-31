export const PAGINATION_MAX_LIMIT = 500;
export const DEFAULT_LIMIT = 20;
export const LIMIT_OPTIONS = [20, 50, 100, 200];
export const TABLE_VIRTUAL_THRESHOLD = 60;
export const TABLE_VIRTUAL_INITIAL_ROWS = 40;
export const TABLE_VIRTUAL_OVERSCAN = 10;
export const TABLE_VIRTUAL_ROW_HEIGHT = 56;
export const API_ERROR_MESSAGE_KEYS = {
  "Telefon raqam yoki parol xato": "badCredentials",
  "access denied!": "forbidden",
  "Your account is deactivated": "deactivated",
  "User already exists": "userExists",
  "User limit reached for this business": "userLimit",
} as const;
export const NAME_LANGUAGES = ["uz", "ru", "uz_cryl"] as const;
export const DATE_FORMAT = "dd.MM.yyyy";
export const NUMERIC_MAX_DIGITS = 15;
