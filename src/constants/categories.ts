// The one list of business categories: slugs, the names shown everywhere, and
// legacy spellings. The backend mirrors the aliases in utils/categoryUtils.js.

export interface CategoryDefinition {
  slug: string;
  label: string;
  /** Offered in the header menu and category chips */
  browse?: boolean;
}

export const CATEGORY_DEFINITIONS: CategoryDefinition[] = [
  { slug: "restaurants", label: "Restaurants", browse: true },
  { slug: "beauty-&-spas", label: "Beauty & Spas", browse: true },
  { slug: "home-services", label: "Home Services", browse: true },
  { slug: "coffee-&-tea", label: "Coffee & Tea", browse: true },
  { slug: "food", label: "Food", browse: true },
  { slug: "auto-services", label: "Automotive Services", browse: true },
  { slug: "pets", label: "Pet Services", browse: true },
  { slug: "shopping", label: "Shopping", browse: true },
  { slug: "retail", label: "Retail", browse: true },
  { slug: "professional-services", label: "Professional Services", browse: true },
  { slug: "health-&-medical", label: "Health & Medical", browse: true },
  { slug: "event-planning-&-services", label: "Event Planning & Services", browse: true },
  { slug: "hotels-&-casinos", label: "Hotels & Casinos", browse: true },
  { slug: "nightlife", label: "Nightlife", browse: true },
  { slug: "active-life", label: "Active Life", browse: true },
  { slug: "education", label: "Education", browse: true },
  { slug: "arts-&-entertainment", label: "Arts & Entertainment", browse: true },
  { slug: "publishing-&-books", label: "Publishing & Books", browse: true },
  { slug: "travel-&-activities", label: "Travel & Activities", browse: true },
  { slug: "online-shopping", label: "Online Shopping" },
  { slug: "general-merchandise-store", label: "General Merchandise" },
  { slug: "local-services", label: "Local Services" },
  { slug: "real-estate", label: "Real Estate" },
  { slug: "mass-media", label: "Mass Media" },
  { slug: "airline", label: "Airline" },
];

const CATEGORY_ALIASES: Record<string, string> = {
  "coffee-tea": "coffee-&-tea",
  "coffee-and-tea": "coffee-&-tea",
  "coffee-teas": "coffee-&-tea",
  "coffee-&-teas": "coffee-&-tea",
  "beauty-spas": "beauty-&-spas",
  "beauty-and-spas": "beauty-&-spas",
  "health-medical": "health-&-medical",
  "hotels-casinos": "hotels-&-casinos",
  "arts-entertainment": "arts-&-entertainment",
  entertainment: "arts-&-entertainment",
  "travel-activities": "travel-&-activities",
  "event-planning-services": "event-planning-&-services",
  "publishing-books": "publishing-&-books",
  "publishing-and-books": "publishing-&-books",
  "general-merchandise": "general-merchandise-store",
  "automotive-services": "auto-services",
  "pet-services": "pets",
};

export const normalizeCategorySlug = (value?: string | null) => {
  const slug = String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
  return CATEGORY_ALIASES[slug] || slug;
};

export const CATEGORY_LABELS: Record<string, string> = Object.fromEntries(
  CATEGORY_DEFINITIONS.map(({ slug, label }) => [slug, label]),
);

const SMALL_WORDS = new Set(["and", "of", "the"]);

/** "beauty-&-spas" → "Beauty & Spas" */
export const formatCategoryLabel = (value?: string | null) => {
  const slug = normalizeCategorySlug(value);
  if (!slug) return "";
  if (CATEGORY_LABELS[slug]) return CATEGORY_LABELS[slug];
  return slug
    .split("-")
    .filter(Boolean)
    .map((word, index) =>
      word === "&" || (index > 0 && SMALL_WORDS.has(word))
        ? word
        : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(" ");
};
