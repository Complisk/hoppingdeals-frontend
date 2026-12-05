import { formatCategoryLabel } from "@/constants/categories";

export const SITE_NAME = "Hopping Deals";
export const SITE_URL = "https://www.hoppingdeals.world";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/logo.png`;
export const DEFAULT_TITLE = "Hopping Deals | Local Business Promotions and Deals";
export const DEFAULT_DESCRIPTION =
  "Discover coupons and promotions directly from local businesses. Browse deals on restaurants, beauty, auto services, shopping, and more near you.";
export const DEFAULT_KEYWORDS = [
  "hopping deals",
  "local coupons",
  "business promotions",
  "flash deals",
  "limited-time offers",
  "local deals",
  "small business marketing",
];

export type StructuredData =
  | Record<string, unknown>
  | Array<Record<string, unknown>>;

export const buildCanonicalUrl = (pathname = "/") => {
  if (!pathname || pathname === "/") {
    return SITE_URL;
  }

  return `${SITE_URL}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
};

export const toAbsoluteUrl = (value?: string | null) => {
  if (!value) {
    return DEFAULT_OG_IMAGE;
  }

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }

  return `${SITE_URL}${value.startsWith("/") ? value : `/${value}`}`;
};

export const withSiteName = (title?: string) => {
  if (!title) {
    return DEFAULT_TITLE;
  }

  if (title.includes(SITE_NAME)) {
    return title;
  }

  return `${title} | ${SITE_NAME}`;
};

export const formatCategoryName = (slug?: string) => {
  if (!slug) {
    return "Category";
  }

  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    // keep the raw slug
  }
  return formatCategoryLabel(decoded);
};
