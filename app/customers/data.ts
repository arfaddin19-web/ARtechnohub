// Genuine MPOS Software / MPOS customers.
//
// IMPORTANT: same rule as components/reviews.ts. Only add a business here if
// the customer has actually agreed to be named. Do NOT invent a testimonial
// quote, a star rating, or a claim about which modules were installed -- a
// fabricated customer story is a Google structured-data violation and a
// trust problem with the business named on the page.
//
// `quote` and `installed` stay optional. Fill them only from something the
// customer actually said, or from records of what was deployed. Until then
// the page renders the factual card only.

export type Customer = {
  business: string;
  owner: string;
  /** Business type, taken from the business itself. */
  type: string;
  /** Only where the location is confirmed. Leave blank rather than guess. */
  location?: string;
  /** What MPOS was deployed, if known. */
  installed?: string;
  /** Verbatim words from the customer. Never paraphrased into a testimonial. */
  quote?: string;
  /** Use-case page that matches this business type. */
  href: string;
  linkLabel: string;
};

export const CUSTOMERS: Customer[] = [
  {
    business: 'WRC College Canteen',
    owner: 'Ramesh Tripathi',
    type: 'College canteen',
    href: '/use-cases/restaurants-cafes/',
    linkLabel: 'MPOS for canteens and food counters',
  },
  {
    business: 'Fairytale Clothing',
    owner: 'Sneha Rimal',
    type: 'Clothing store',
    href: '/use-cases/retail-stores/',
    linkLabel: 'MPOS for retail shops',
  },
  {
    business: 'Aqsa Kitchen',
    owner: 'Nasim',
    type: 'Halal restaurant and fast food',
    location: 'New Road, Pokhara',
    href: '/use-cases/restaurants-cafes/',
    linkLabel: 'MPOS for restaurants and cafés',
  },
  {
    business: 'Teazy Rooftop',
    owner: 'Symon Shrestha',
    type: 'Rooftop café and restaurant',
    href: '/use-cases/restaurants-cafes/',
    linkLabel: 'MPOS for restaurants and cafés',
  },
];
