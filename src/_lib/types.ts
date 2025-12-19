// Shared product types used across the app
export type RawProduct = {
  goods_id?: number | string;
  id?: number | string;
  title?: string;
  name?: string;
  thumb_url?: string;
  image?: string;
  // Some product data uses nested price_info with dotted keys; support both
  price_info?: {
    price_str?: string;
    market_price_str?: string;
    reduction?: number;
  };
  // Some data sources use dotted-string keys when parsed from external JSON
  "price_info.price_str"?: string;
  "price_info.market_price_str"?: string;
  // Flat price fields used by some endpoints
  price?: string;
  oldPrice?: string;
  sales_num?: string;
  [key: string]: unknown;
};

export type Product = {
  id: string | number;
  name: string;
  image?: string;
  price?: string;
  oldPrice?: string;
  description?: string;
  categories?: string[];
  [key: string]: unknown;
};
