// MPOS use-case pages, one per business vertical.
//
// Same rule as features/data.ts: only claim what MasterPOS actually does.
// These pages exist because a buyer searching "salon software Nepal" needs to
// see their own workflow, not a generic feature list.

export type UseCase = {
  slug: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  intro: string;
  sections: { title: string; body: string; items: string[] }[];
  table?: { caption: string; head: string[]; rows: string[][] };
  faq: { q: string; a: string }[];
  links: { href: string; label: string }[];
};

export const USE_CASES: UseCase[] = [
  {
    slug: 'restaurants-cafes',
    eyebrow: 'MPOS FOR · RESTAURANTS & CAFÉS',
    h1: 'Restaurant and Café Management Software',
    metaTitle: 'Restaurant & Café Management Software Nepal | MPOS',
    description:
      'MPOS for restaurants and cafés: table and counter orders, incremental KOT, kitchen display, fast billing, inventory with recipes, and sales reporting.',
    keywords: [
      'restaurant management software nepal',
      'cafe pos software nepal',
      'restaurant billing software nepal',
      'restaurant pos system pokhara',
      'cafe billing software nepal',
    ],
    intro:
      'The full service cycle on one system: the waiter takes the order, the kitchen gets the ticket, the cashier settles the bill and the owner sees what sold. Built restaurant-first, not adapted from a retail till.',
    sections: [
      {
        title: 'Front of house',
        body: 'The floor moves fast and changes constantly. MPOS is built around open tables rather than a sequence of screens.',
        items: [
          'Table floor colour-coded by state',
          'Merge tables when a larger party arrives',
          'Split a bill by item or by guest',
          'Transfer an order mid-service',
          'Hold and resume an order',
          'Dine-in, takeaway and counter orders',
          'Guest QR menu synced with the POS menu — view-only or scan-to-order',
        ],
      },
      {
        title: 'Kitchen and bar',
        body: 'The ticket that reaches the kitchen decides whether the dish is right. MPOS generates it from the order already taken.',
        items: [
          'Incremental KOT — only new items are sent',
          'Kitchen display alongside thermal printing',
          'Separate destinations for kitchen, bar and dessert',
          'Reprint recorded, cancelled KOTs tracked',
          'KOT history and timeline after service',
        ],
      },
      {
        title: 'Billing and the day end',
        body: 'Money handling that closes cleanly at 11pm instead of being reconstructed the next morning.',
        items: [
          'POS session per counter with drawer control',
          'Partial and advance payments',
          'FonePay dynamic QR alongside cash',
          'Sales returns against the original bill',
          'Day End blocked until bills are closed, cash counted',
        ],
      },
      {
        title: 'Kitchen stock and cost',
        body: 'What you buy, what you cook and what you sell should be one conversation.',
        items: [
          'Purchases, returns and supplier records',
          'Recipe (BOM) lines so dishes consume ingredients',
          'Reorder report before you run out',
          'Stock valuation and consumption',
          'Item-wise sales and profitability',
        ],
      },
    ],
    table: {
      caption: 'A service in MPOS, from seating to day end',
      head: ['Moment', 'What staff do', 'What MPOS records'],
      rows: [
        ['Party seated', 'Waiter opens the table on a phone or terminal.', 'Table state becomes occupied.'],
        ['Order taken', 'Items, quantities and notes added.', 'Order lines ready to send as KOT.'],
        ['KOT sent', 'Server saves; only unprinted items go out.', 'Kitchen ticket with print status.'],
        ['Bill settled', 'Discount, tax and payment recorded.', 'Sale, stock movement and VAT position.'],
        ['Day end', 'Cash counted against the expected drawer.', 'Reconciliation difference, if any.'],
      ],
    },
    faq: [
      {
        q: 'Is MPOS built for restaurants specifically?',
        a: 'Yes. MPOS is restaurant and café focused rather than a generic retail till adapted for food service — table management, KOT routing and the service flow are core rather than add-ons.',
      },
      {
        q: 'Can a café use MPOS for counter service only?',
        a: 'Yes. Counter orders work the same way, with billing, stock and reporting connected. Tables are optional rather than mandatory.',
      },
      {
        q: 'Does MPOS work if the internet goes down?',
        a: 'MPOS is deployed on-site with SQL Server Express and is offline-capable, syncing to a central database. Confirm the exact deployment for your setup with MPOS Software.',
      },
      {
        q: 'Can I run more than one branch?',
        a: 'Yes. MPOS carries company and branch structure with role permissions, so multiple outlets can be managed against one system.',
      },
      {
        q: 'How do I get MPOS for my restaurant in Pokhara?',
        a: 'MPOS Software is based in Indramarga-10, Pokhara and provides setup, printer configuration and staff training. Request a demo and we will walk through your own service flow.',
      },
    ],
    links: [
      { href: '/restaurant-management-software-pokhara/', label: 'Restaurant Software in Pokhara' },
      { href: '/features/order-management/', label: 'Order Management' },
      { href: '/features/kot-kitchen/', label: 'KOT & Kitchen' },
      { href: '/products/masterpos/', label: 'MPOS Restaurant' },
      { href: '/restaurant-pos-software/', label: 'Restaurant POS Software' },
    ],
  },
  {
    slug: 'hotels',
    eyebrow: 'MPOS FOR · HOTELS & RESORTS',
    h1: 'Hotel Management and POS Software',
    metaTitle: 'Hotel Management Software Nepal | MPOS',
    description:
      'MPOS for hotels: reservations, front office, room status, check-in and check-out, guest folios with outlet charges, housekeeping and revenue reporting.',
    keywords: [
      'hotel management software nepal',
      'hotel pos software nepal',
      'hotel billing software nepal',
      'hotel pms nepal',
      'front office software nepal',
    ],
    intro:
      'A hotel is two businesses sharing one guest: the room and everything charged to it. MPOS keeps front office, housekeeping and outlet billing working from the same record.',
    sections: [
      {
        title: 'Front office',
        body: 'The desk needs the whole property visible without opening five screens.',
        items: [
          'Reservations, room types, rates and availability',
          'Deposits and cancellations',
          'Check-in and check-out workflow',
          'Room status at a glance',
          'Guest profiles and folios',
        ],
      },
      {
        title: 'Housekeeping in step',
        body: 'A room marked clean by housekeeping has to be a room the desk can sell.',
        items: [
          'Room cleaning and inspection status',
          'Room moves and extensions',
          'Maintenance notes',
          'Front office and housekeeping on the same room list',
        ],
      },
      {
        title: 'Outlet charges to the right folio',
        body: 'This is where hotel POS earns its keep. Restaurant, bar and banquet charges must reach the guest folio exactly once.',
        items: [
          'Post outlet charges to a guest folio',
          'Charge to room at any outlet',
          'Split and settle folios',
          'Keep cash sales separate from account sales',
          'Folio settlement at check-out',
        ],
      },
      {
        title: 'Reporting',
        body: 'Room revenue and outlet revenue should be readable side by side.',
        items: [
          'Occupancy and revenue reports',
          'Outlet sales reports',
          'Payment summaries',
          'Trial balance, profit and loss and balance sheet',
        ],
      },
    ],
    faq: [
      {
        q: 'Can MPOS post restaurant charges to a guest room?',
        a: 'Yes. Outlet charges can be posted to the guest folio so the front desk settles everything at check-out, with cash sales kept separate from account sales.',
      },
      {
        q: 'Does MPOS handle reservations and check-in?',
        a: 'Reservations cover room types, rates, availability, deposits and cancellations, and the front-desk workflow moves a guest through check-in and check-out against a folio.',
      },
      {
        q: 'Is housekeeping included?',
        a: 'Yes. Room cleaning, inspection and status changes are tracked, so front office and housekeeping work from the same room list rather than a separate sheet.',
      },
      {
        q: 'Can a hotel run its restaurant and front desk on the same system?',
        a: 'Yes. That is the main advantage of an integrated setup — outlet sales, room charges and the property reports come from one record instead of two systems that must be reconciled.',
      },
      {
        q: 'Does MPOS report occupancy and revenue?',
        a: 'Occupancy and revenue reports sit alongside outlet sales, payment summaries and the full accounts set including trial balance and profit and loss.',
      },
    ],
    links: [
      { href: '/hotel-management-software/', label: 'Hotel Management Software' },
      { href: '/hotel-pos-software/', label: 'Hotel POS Software' },
      { href: '/products/hotel/', label: 'MPOS Hotel' },
      { href: '/features/billing-payments/', label: 'Billing & Folios' },
    ],
  },
  {
    slug: 'spas-salons',
    eyebrow: 'MPOS FOR · SPAS, SALONS & PARLOURS',
    h1: 'Spa and Salon Management Software',
    metaTitle: 'Spa & Salon Management Software Nepal | MPOS',
    description:
      'MPOS for spas and salons: appointment calendar with walk-ins, therapist and room assignment, service packages, product sales, customer history and billing.',
    keywords: [
      'salon software nepal',
      'spa management software nepal',
      'salon billing software nepal',
      'appointment booking software nepal',
      'parlour software nepal',
    ],
    intro:
      'The day is a schedule of people and rooms. MPOS shows who is booked, who walked in, which therapist is free and which room is open — then bills the service without a second system.',
    sections: [
      {
        title: 'Appointments and walk-ins',
        body: 'A salon day mixes booked slots with people who just arrived. Both need to move through the same calendar.',
        items: [
          'Day view by time, service and staff',
          'Walk-in handling alongside bookings',
          'Service durations respected',
          'Double booking prevented',
        ],
      },
      {
        title: 'Therapists and rooms',
        body: 'Rooms and beds work the way tables work in a restaurant — opened, moved, updated and closed.',
        items: [
          'Therapist assignment by service',
          'Staff schedules and shift rosters',
          'Room and bed management',
          'Service-linked staff availability',
        ],
      },
      {
        title: 'Services, packages and products',
        body: 'What you sell is rarely one thing. MPOS handles services, multi-visit packages and retail products in one menu.',
        items: [
          'Service menus with durations and prices',
          'Packages and add-ons',
          'Retail product sales alongside services',
          'Per-unit pricing where a service has variants',
        ],
      },
      {
        title: 'The customer record',
        body: 'Returning clients are the business. Their history should be readable at the desk in seconds.',
        items: [
          'Visit history and services taken',
          'Membership and points',
          'Balances visible while billing',
          'Configurable discount offers',
        ],
      },
    ],
    faq: [
      {
        q: 'Can MPOS handle both appointments and walk-ins?',
        a: 'Yes. The calendar shows the day by time, service and staff, with walk-in customers handled alongside booked slots so neither has to be written somewhere else.',
      },
      {
        q: 'Does MPOS stop double booking a therapist?',
        a: 'The appointment view is built around staff and room availability, with service durations accounted for, so overlapping assignments are visible rather than discovered by the client.',
      },
      {
        q: 'Can I sell packages and retail products, not just single services?',
        a: 'Yes. Services, packages, add-ons and product sales sit in the same menu and settle through the same billing flow.',
      },
      {
        q: 'Is there a loyalty or membership feature?',
        a: 'Customers can be held as members with points earned and redeemed against the record, alongside visit history and configurable discount offers.',
      },
      {
        q: 'Can I bill a room or a therapist’s service separately?',
        a: 'Billing covers completed services, packages, products and other charges, with payment tracking and sales returns where a service is reversed.',
      },
    ],
    links: [
      { href: '/spa-salon-software/', label: 'Spa & Salon Software' },
      { href: '/products/spa/', label: 'MPOS Spa' },
      { href: '/features/customers-loyalty/', label: 'Customers & Loyalty' },
      { href: '/payroll-software-nepal/', label: 'Payroll for Staff' },
    ],
  },
  {
    slug: 'banquets-events',
    eyebrow: 'MPOS FOR · BANQUETS & EVENTS',
    h1: 'Banquet and Event Venue Management Software',
    metaTitle: 'Banquet Management Software Nepal | MPOS',
    description:
      'MPOS for banquet and event venues: enquiries, hall availability, bookings with deposits, packages and menus, quotations, event billing and outstanding balances.',
    keywords: [
      'banquet management software nepal',
      'event management software nepal',
      'hall booking software nepal',
      'banquet billing software',
      'venue booking system nepal',
    ],
    intro:
      'An event starts weeks before the hall is used and ends weeks after. MPOS carries the enquiry, the deposit, the package, the event-day changes and the final settlement as one connected record.',
    sections: [
      {
        title: 'Enquiry to confirmed booking',
        body: 'Every event begins as an enquiry that may or may not convert. Keeping them recorded is how a venue stops losing leads to a notebook.',
        items: [
          'Event date, time and expected guest count',
          'Hall and venue availability check',
          'Client details and requirements',
          'Booking status from enquiry to confirmed',
          'Deposits and advances recorded',
        ],
      },
      {
        title: 'Packages and menus',
        body: 'Reusable packages make quoting fast and consistent instead of rebuilding every proposal.',
        items: [
          'Food and beverage packages',
          'Customisable menus per event',
          'Optional extras and services',
          'Reusable templates',
        ],
      },
      {
        title: 'From quotation to settlement',
        body: 'The money flow of an event is rarely a single payment. MPOS follows it properly.',
        items: [
          'Quotation issued from the package',
          'Advance payment recorded',
          'Final event billing after the event',
          'Outstanding balances tracked',
          'Sales returns where an item is reversed',
        ],
      },
      {
        title: 'Event-day operations',
        body: 'The venue still needs to serve food on the night, which is where banquet work meets restaurant work.',
        items: [
          'Assigned staff and service notes',
          'Order and KOT flow during the event',
          'Changes recorded while the event runs',
          'Event and revenue reporting afterwards',
        ],
      },
    ],
    faq: [
      {
        q: 'Can MPOS manage hall availability and bookings?',
        a: 'Yes. Halls and event spaces carry availability and booking status, so an enquiry can be checked against existing bookings before it is confirmed.',
      },
      {
        q: 'How are banquet payments handled?',
        a: 'The flow moves from quotation to advance or deposit, then final billing after the event, with outstanding balances tracked until settlement.',
      },
      {
        q: 'Can I build reusable event packages?',
        a: 'Yes. Packages combine food, beverages, services and optional extras as reusable templates that can then be adjusted for a specific event.',
      },
      {
        q: 'Does banquet billing connect to restaurant service during an event?',
        a: 'Yes. Because banquet and restaurant share the MPOS platform, service during the event can run through the same order and KOT flow rather than a separate sheet.',
      },
      {
        q: 'Can I see which events made money?',
        a: 'Event and revenue reporting sit alongside sales profitability and ranking, so performance can be reviewed by event rather than only by period.',
      },
    ],
    links: [
      { href: '/banquet-management-software/', label: 'Banquet Software' },
      { href: '/products/banquet/', label: 'MPOS Banquet' },
      { href: '/features/order-management/', label: 'Orders & Tables' },
      { href: '/use-cases/restaurants-cafes/', label: 'Restaurant Workflows' },
    ],
  },
  {
    slug: 'retail-stores',
    eyebrow: 'MPOS FOR · RETAIL & GENERAL STORES',
    h1: 'Retail and General Store Billing Software',
    metaTitle: 'Retail & General Store Billing Software Nepal | MPOS',
    description:
      'MPOS for retail shops and general stores: counter billing, barcode-ready item lookup, multi-unit pricing, purchases, stock across warehouses and VAT reporting.',
    keywords: [
      'retail pos software nepal',
      'general store billing software nepal',
      'shop billing software nepal',
      'grocery billing software nepal',
      'retail inventory software nepal',
    ],
    intro:
      'A shop counter needs speed first: find the item, bill it, take the money. MPOS keeps that fast while the stock, purchase and VAT records update underneath.',
    sections: [
      {
        title: 'Counter speed',
        body: 'Retail billing is judged in seconds per customer. MPOS is built around a short path from item to paid.',
        items: [
          'Fast counter billing',
          'Item and category lookup',
          'Discounts and offers applied at the order',
          'Multiple payment modes including FonePay QR',
          'Sales returns against the original bill',
        ],
      },
      {
        title: 'Units and pricing that match how you buy',
        body: 'Shops sell the same product in more than one unit, and the rates are not simply multiples of each other.',
        items: [
          'Multi-unit products with conversion to base',
          'Independent rates per unit',
          'Separate dine-in, takeaway and purchase rates where relevant',
          'Categories and hierarchical groups',
        ],
      },
      {
        title: 'Stock you can trust',
        body: 'Retail shrinkage is rarely dramatic. It is a slow drift that only a stock record reveals.',
        items: [
          'Purchases and purchase returns',
          'Multi-warehouse stock and transfers',
          'Stock adjustment against a count sheet',
          'Reorder report and stock valuation',
          'Stock ledger per item',
        ],
      },
      {
        title: 'Papers the accountant needs',
        body: 'Retail carries more VAT exposure than most businesses because of the volume of small bills.',
        items: [
          'VAT sales and purchase reports in IRD format',
          'PAN and VAT bill types applied correctly',
          'Sequential numbering with void instead of delete',
          'Trial balance, profit and loss, balance sheet',
        ],
      },
    ],
    faq: [
      {
        q: 'Can MPOS bill quickly at a busy counter?',
        a: 'Yes. Counter billing is a core flow with item lookup, discounts, multiple payment modes and sales returns, rather than a sequence of screens built for a restaurant table.',
      },
      {
        q: 'How does MPOS handle selling in different units?',
        a: 'Products support multiple units with conversion to a base unit, and rates are set independently per unit rather than being multiplied automatically from a base price.',
      },
      {
        q: 'Can I track stock across more than one shop?',
        a: 'Yes. Warehouses are supported with confirmed transfers between them, so stock is held per location and can be moved deliberately.',
      },
      {
        q: 'Is MPOS suitable for a grocery or general store?',
        a: 'It covers the essentials — fast counter billing, multi-unit products, purchases, stock control and VAT reporting. Confirm the item volume and barcode workflow for your store during a demo.',
      },
      {
        q: 'Does MPOS handle VAT on many small bills?',
        a: 'VAT sales, purchase, return and summary reports are generated in IRD format from the transactions themselves, with PAN and VAT bill types applied by the system.',
      },
    ],
    links: [
      { href: '/billing-software-nepal/', label: 'Billing Software Nepal' },
      { href: '/features/inventory-stock/', label: 'Inventory & Stock' },
      { href: '/ird-approved-billing-software-nepal/', label: 'IRD Approved Billing' },
      { href: '/pos-software-nepal/', label: 'POS Software Nepal' },
    ],
  },
  {
    slug: 'bakeries-juiceries',
    eyebrow: 'MPOS FOR · BAKERIES, JUICE & SWEET SHOPS',
    h1: 'Bakery, Juice Shop and Sweet Shop Billing Software',
    metaTitle: 'Bakery & Juice Shop Billing Software Nepal | MPOS',
    description:
      'MPOS for bakeries, juice shops and sweet shops: fast counter billing, recipe-based stock for prepared items, weighing units, daily production and VAT reporting.',
    keywords: [
      'bakery billing software nepal',
      'juice shop pos nepal',
      'sweet shop billing software nepal',
      'bakery pos software nepal',
      'food shop billing software nepal',
    ],
    intro:
      'These shops share one hard problem: you make the stock and you sell it the same day. MPOS connects what you produced, what you sold and what is left before it goes stale.',
    sections: [
      {
        title: 'Counter speed, again',
        body: 'A lunchtime queue at a juice counter does not wait. Billing has to be the shortest path on the screen.',
        items: [
          'Fast counter billing',
          'Item and category lookup',
          'Discounts and offers',
          'Cash, card and FonePay QR payment',
          'Sales returns when something is replaced',
        ],
      },
      {
        title: 'Production to stock',
        body: 'Prepared items consume ingredients, and that consumption is what tells you what tomorrow should produce.',
        items: [
          'Recipe (BOM) lines per product',
          'Ingredients consumed when the item sells',
          'Four product types: raw, inventory, service, consumable',
          'Wastage and adjustment recorded',
          'Consumption and recipe sourcing reports',
        ],
      },
      {
        title: 'Units that fit food',
        body: 'Sweets and bakery items are sold by piece, by weight and by box. MPOS handles all three without rewriting the price.',
        items: [
          'Multi-unit products with conversion to base',
          'Independent rate per unit',
          'Categories and hierarchical groups',
          'Purchase pricing kept separate from selling price',
        ],
      },
      {
        title: 'End of day',
        body: 'Production businesses need to know what was made, what was sold and what did not make it.',
        items: [
          'Item-wise sales for the day',
          'Stock summary and valuation',
          'Reorder for ingredients',
          'Day End with cash reconciliation',
        ],
      },
    ],
    faq: [
      {
        q: 'Can MPOS track what a baked item is made from?',
        a: 'Yes. Products carry bill-of-materials recipe lines, so selling a prepared item consumes its ingredients and the consumption report shows what the day actually used.',
      },
      {
        q: 'Does MPOS handle selling by weight and by piece?',
        a: 'Products support multiple units with conversion to a base unit and an independent rate for each, so the same item can be sold by piece or by weight.',
      },
      {
        q: 'Is MPOS fast enough for a busy juice counter?',
        a: 'Counter billing is a core flow with item lookup, discounts and multiple payment modes. During a demo we can walk through a rush on your own item list.',
      },
      {
        q: 'Can I see what was wasted?',
        a: 'Wastage and stock adjustment are recorded as documents against a count sheet, rather than being quietly absorbed into the stock figure.',
      },
      {
        q: 'How do I handle VAT at a food shop?',
        a: 'VAT sales, purchase and summary reports are produced in IRD format, with PAN and VAT bill types applied by the system. Confirm your registration obligations with your accountant.',
      },
    ],
    links: [
      { href: '/billing-software-nepal/', label: 'Billing Software Nepal' },
      { href: '/features/inventory-stock/', label: 'Recipes & Stock' },
      { href: '/use-cases/restaurants-cafes/', label: 'Restaurant Workflows' },
      { href: '/ird-approved-billing-software-nepal/', label: 'IRD Approved Billing' },
    ],
  },
];

export const USE_CASE_SLUGS = USE_CASES.map((u) => u.slug);

export function getUseCase(slug: string) {
  return USE_CASES.find((u) => u.slug === slug);
}
