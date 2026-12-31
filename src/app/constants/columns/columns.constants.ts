export const MODULE_COLUMNS = { key: true, order: true, pages: true };
export const PAGE_COLUMNS = {
  key: true,
  module: true,
  parent: true,
  order: true,
};
export const PERMISSION_COLUMNS = {
  key: true,
  module: true,
  page: true,
  type: true,
};
export const UNIT_COLUMNS = { key: true };
export const CURRENCY_COLUMNS = { symbol: true };
export const REGION_COLUMNS = {};
export const TOWN_COLUMNS = { region: true };
export const AGENT_COLUMNS = { code: true };
export const BUSINESS_COLUMNS = {
  agent: true,
  location: true,
  users: true,
  status: true,
  endsAt: true,
};

export const BUSINESS_PRODUCT_COLUMNS = {
  variants: true,
  purchase_price: true,
  retail_price: true,
  wholesale_price: true,
  category: true,
  date: true,
};
