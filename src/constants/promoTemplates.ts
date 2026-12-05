// Built-in promotion backgrounds served from /public/promo-templates. Each keeps
// its centre clear for the business's own text.

export interface BuiltInTemplate {
  id: string;
  name: string;
  group: string;
  imageUrl: string;
}

const template = (file: string, name: string, group: string): BuiltInTemplate => ({
  id: `builtin-${file}`,
  name,
  group,
  imageUrl: `/promo-templates/${file}.svg`,
});

export const BUILT_IN_TEMPLATES: BuiltInTemplate[] = [
  template("dining-table", "Table for Two", "Dining"),
  template("dining-feast", "Chef’s Special", "Dining"),
  template("coffee-morning", "Morning Brew", "Coffee & Tea"),
  template("beauty-bloom", "In Bloom", "Beauty & Spas"),
  template("spa-calm", "Spa Calm", "Beauty & Spas"),
  template("auto-garage", "In the Garage", "Automotive"),
  template("shop-bags", "Shopping Day", "Shopping & Retail"),
  template("sale-burst", "Big Announcement", "Shopping & Retail"),
  template("pets-paws", "Paw Prints", "Pet Services"),
  template("home-services", "On Your Street", "Home Services"),
  template("fitness-energy", "Full Energy", "Active Life"),
  template("night-out", "Night Out", "Entertainment"),
  template("book-shelf", "Top Shelf", "Books"),
  template("professional-grid", "Clean Slate", "Professional Services"),
  template("holiday-snow", "Holiday Season", "Seasonal"),
  template("moonlight", "Moonlight", "All Purpose"),
];

export const TEMPLATE_GROUPS = Array.from(
  new Set(BUILT_IN_TEMPLATES.map((item) => item.group)),
);
