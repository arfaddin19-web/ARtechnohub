// MPOS feature pages.
//
// Every claim here is taken from MASTERPOS_REFERENCE.md, which is a snapshot of
// the live MasterPOS API surface. Do not add a capability to this file unless it
// exists in the running product -- a feature page that promises something the
// software cannot do becomes a support ticket and a bounce.

export type FeaturePage = {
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

export const FEATURES: FeaturePage[] = [
  {
    slug: 'order-management',
    eyebrow: 'MPOS FEATURE · ORDERS & TABLES',
    h1: 'Order and Table Management',
    metaTitle: 'Order Management Software with Table & KOT Flow | MPOS',
    description:
      'Take, merge, split and transfer restaurant orders across tables and terminals in MPOS, with live table status, held bills and order notes.',
    keywords: [
      'order management software nepal',
      'restaurant table management software',
      'table booking software nepal',
      'pos order management',
      'waiter order taking app',
    ],
    intro:
      'One live screen for every open order. Take orders at the table or the counter, move them between tables, split them across guests, hold them and come back — without writing anything twice.',
    sections: [
      {
        title: 'Orders that move',
        body: 'Real restaurant service is not a straight line. Guests combine tables, ask for the bill to be split, add a dish after the KOT has gone out. MPOS is built around those changes rather than treating them as exceptions.',
        items: [
          'Create an order from a table or a counter terminal',
          'Merge two tables when a larger party arrives',
          'Split a bill by item or by guest',
          'Transfer an order to another table mid-service',
          'Hold an order and resume it later',
          'Attach a note the kitchen and cashier both see',
        ],
      },
      {
        title: 'Table floor at a glance',
        body: 'The floor view shows the state of every table without anyone walking the room to check. Colour tells the floor team what needs attention before a guest has to ask.',
        items: [
          'Green — available',
          'Red — occupied',
          'Amber — partially paid',
          'Blue — reserved',
          'Grey — billed and closed',
          'Table and floor masters configured to your layout',
        ],
      },
      {
        title: 'Built for more than one counter',
        body: 'Terminals are first-class objects in MPOS, so a business can run several counters, floors or outlets against the same data instead of reconciling separate machines at the end of the night.',
        items: [
          'Multiple POS terminals sharing one order book',
          'Company and branch structure for multi-location businesses',
          'Role permissions that differ per terminal',
          'Orders visible to managers across all counters',
        ],
      },
      {
        title: 'What stays connected',
        body: 'An order is never just an order. It carries the KOT to the kitchen, the line to the bill, the sale to inventory and the figure to the daily report.',
        items: [
          'Order lines drive the KOT sent to the kitchen',
          'Closing the bill writes the sale into reports',
          'Stock movement is recorded against what was sold',
          'Discount offers can be applied at order level',
        ],
      },
    ],
    faq: [
      {
        q: 'Can MPOS split one table bill across several guests?',
        a: 'Yes. An order can be split by item or by guest, and partial or advance payments can be recorded against each part before the final consolidated bill is printed.',
      },
      {
        q: 'What happens if a guest adds a dish after the KOT has been sent?',
        a: 'MPOS sends KOTs incrementally, so only the items that have not yet been printed go out on the next ticket. The kitchen is not re-sent the whole table.',
      },
      {
        q: 'Can I move an order from one table to another?',
        a: 'Yes. Orders can be transferred between tables, and two tables can be merged when a larger group sits together. The running order follows the table.',
      },
      {
        q: 'Does the table view show which tables need attention?',
        a: 'The floor view colour-codes each table: available, occupied, partially paid, reserved or billed, so the floor team can see what needs serving without walking the room.',
      },
      {
        q: 'Can I hold an order and come back to it?',
        a: 'Yes. Orders can be held and resumed, which suits counters where a customer steps away or a kitchen delay means the bill is settled later.',
      },
    ],
    links: [
      { href: '/features/kot-kitchen/', label: 'KOT & Kitchen Display' },
      { href: '/features/billing-payments/', label: 'Billing & Payments' },
      { href: '/use-cases/restaurants-cafes/', label: 'For Restaurants & Cafés' },
      { href: '/products/masterpos/', label: 'MPOS Restaurant' },
    ],
  },
  {
    slug: 'kot-kitchen',
    eyebrow: 'MPOS FEATURE · KITCHEN',
    h1: 'KOT and Kitchen Display',
    metaTitle: 'KOT Software & Kitchen Order Ticket System | MPOS Nepal',
    description:
      'MPOS sends Kitchen Order Tickets incrementally to the kitchen printer or display, with reprint controls, cancelled-KOT tracking and full KOT history.',
    keywords: [
      'kot software nepal',
      'kitchen order ticket system',
      'kot billing software',
      'restaurant kitchen display system',
      'kot printer software nepal',
    ],
    intro:
      'The Kitchen Order Ticket is where a mistake costs a dish. MPOS generates KOTs from the order the waiter already entered, sends only what is new, and keeps a record of every ticket printed, reprinted and cancelled.',
    sections: [
      {
        title: 'Incremental KOT, not repeated tickets',
        body: 'When a guest adds a dish to an open table, reprinting the whole ticket sends the kitchen work it has already done. MPOS tracks what has already been printed and sends only the pending items.',
        items: [
          'Only unprinted items are sent on the next KOT',
          'Open tables can be added to without restarting the ticket',
          'Print destinations assigned per station',
          'Kitchen, bar and dessert can receive separate tickets',
        ],
      },
      {
        title: 'A kitchen screen, not just a printer',
        body: 'MPOS includes a dedicated kitchen view so the pass can work from a screen when a printer is not the right answer. Tickets appear as they are sent from the floor.',
        items: [
          'Live kitchen screen showing incoming orders',
          'Print status visible from the floor',
          'Controlled reprint instead of a second handwritten ticket',
          'Cancelled KOTs tracked rather than disappearing',
        ],
      },
      {
        title: 'Every ticket leaves a trail',
        body: 'KOT history is one of the most useful records a restaurant has, because it separates what was ordered from what was finally billed.',
        items: [
          'KOT history with date and order filters',
          'Cancelled KOT register',
          'KOT timeline across a service',
          'Product search across tickets',
        ],
      },
      {
        title: 'Why this cuts errors',
        body: 'Handwritten tickets fail in predictable ways: unreadable quantities, items added after the slip left the floor, and tickets that vanish. A system-generated ticket removes all three.',
        items: [
          'Quantities come from the order, not from handwriting',
          'Changes reach the kitchen without a runner',
          'Nothing is billed that was not ordered',
          'Disputes can be settled from the record',
        ],
      },
    ],
    faq: [
      {
        q: 'What is a KOT in a restaurant?',
        a: 'A KOT is a Kitchen Order Ticket — the instruction telling the kitchen what to prepare, for which table and in what quantity. It is an internal instruction, not the customer bill.',
      },
      {
        q: 'Does MPOS send the whole ticket again when an item is added?',
        a: 'No. KOTs are incremental, so only items that have not yet been printed are sent. The kitchen receives the new dish without re-reading everything already on the pass.',
      },
      {
        q: 'Can I reprint a KOT?',
        a: 'Yes, reprint is supported and the reprint is recorded. Cancelled KOTs are tracked separately instead of being removed from the record.',
      },
      {
        q: 'Can different stations receive different tickets?',
        a: 'Yes. Print destinations are assigned in MPOS, so kitchen, bar and other stations can each receive the items relevant to them.',
      },
      {
        q: 'Can I review KOT history after service?',
        a: 'Yes. MPOS provides KOT history, a cancelled KOT register, a KOT timeline and product search, which together let you compare what was ordered against what was billed.',
      },
    ],
    links: [
      { href: '/blog/what-is-kot-restaurant/', label: 'What Is KOT? Full Guide' },
      { href: '/features/order-management/', label: 'Order & Table Management' },
      { href: '/hardware/thermal-printer/', label: 'Kitchen Thermal Printers' },
      { href: '/use-cases/restaurants-cafes/', label: 'For Restaurants & Cafés' },
    ],
  },
  {
    slug: 'billing-payments',
    eyebrow: 'MPOS FEATURE · BILLING',
    h1: 'Billing, Payments and Cash Control',
    metaTitle: 'Restaurant Billing Software with POS Sessions & QR Payments | MPOS',
    description:
      'MPOS handles billing sessions, partial and advance payments, multi-mode splits, FonePay dynamic QR, sales returns and end-of-day cash reconciliation.',
    keywords: [
      'restaurant billing software nepal',
      'pos billing software',
      'billing software with qr payment nepal',
      'pos session cash reconciliation',
      'fast billing software nepal',
    ],
    intro:
      'Billing is where the money is. MPOS runs each counter as a session, lets payments be taken in parts and across different modes, and closes the day against counted cash rather than assumed totals.',
    sections: [
      {
        title: 'Sessions instead of a free-for-all',
        body: 'Every billing counter runs inside a POS session. A session must be open before anything can be billed, which means there is always an answer to who was on the till and what the drawer should hold.',
        items: [
          'Open, close and reopen a session',
          'Session summary before closing',
          'Cash drawer expected versus counted',
          'Business day end with reconciliation',
        ],
      },
      {
        title: 'Payments the way customers actually pay',
        body: 'Rarely does one bill equal one payment in one mode. MPOS records partial and advance payments, splits a bill across methods, and voids a wrong entry without voiding the bill.',
        items: [
          'Partial and advance payments',
          'Split across multiple payment modes per installment',
          'Void an individual payment without voiding the order',
          'FonePay dynamic QR generation with status polling',
          'Cash, card and account-based settlement',
        ],
      },
      {
        title: 'Returns and corrections',
        body: 'MPOS prefers a visible correction to a silent edit. Documents are numbered sequentially and corrected by void or return, so the audit trail stays intact.',
        items: [
          'Sales returns against the original bill',
          'Register invoice printing',
          'Sequential numbering on every document',
          'Void and cancel rather than delete',
          'Audit log with per-record change history',
        ],
      },
      {
        title: 'Closing the day',
        body: 'Day End cannot complete while bills are still open, and it expects cash to be counted. That single rule catches most shrinkage at the point it happens rather than at month end.',
        items: [
          'Blocked while open bills exist',
          'Cash reconciliation expected versus counted',
          'Session summary per terminal',
          'Figures flow into sales and VAT reports',
        ],
      },
    ],
    table: {
      caption: 'What MPOS records at every billing counter',
      head: ['Stage', 'What happens', 'What you can prove afterwards'],
      rows: [
        ['Open session', 'A staff member opens the till and the session is recorded.', 'Who was billing, and from when.'],
        ['Take order', 'Order lines are entered, discounts applied, KOT sent.', 'What was ordered and by whom.'],
        ['Take payment', 'Full, partial or advance payments across multiple modes.', 'How the bill was settled and by what method.'],
        ['Close bill', 'The bill closes and the sale is written to reports.', 'The sale, the stock movement and the VAT position.'],
        ['End day', 'Cash is counted against the expected drawer total.', 'Whether the counted cash matches the recorded sales.'],
      ],
    },
    faq: [
      {
        q: 'Can MPOS take a part payment now and the rest later?',
        a: 'Yes. Partial and advance payments are supported, including splitting a single installment across multiple payment modes. Only the final consolidated bill is printed.',
      },
      {
        q: 'Does MPOS support QR payments in Nepal?',
        a: 'MPOS supports FonePay dynamic QR generation with status polling, alongside cash and other configured payment modes.',
      },
      {
        q: 'How does MPOS handle end-of-day cash?',
        a: 'Business day end cannot complete while bills are open, and it includes cash reconciliation between the expected and counted drawer totals. That difference is visible immediately rather than at month end.',
      },
      {
        q: 'Can a wrong payment be corrected?',
        a: 'An individual payment can be voided without voiding the whole order, and sales returns are raised against the original bill. Nothing is silently deleted.',
      },
      {
        q: 'Does MPOS number bills automatically?',
        a: 'Yes. Every document uses sequential numbering through next-number endpoints, with void or cancel used instead of deletion so the sequence stays intact.',
      },
    ],
    links: [
      { href: '/ird-approved-billing-software-nepal/', label: 'IRD Approved Billing Software' },
      { href: '/features/vat-compliance/', label: 'VAT & IRD Reporting' },
      { href: '/billing-software-nepal/', label: 'Billing Software Nepal' },
      { href: '/hardware/thermal-printer/', label: 'Receipt Printers' },
    ],
  },
  {
    slug: 'inventory-stock',
    eyebrow: 'MPOS FEATURE · INVENTORY',
    h1: 'Inventory, Purchasing and Stock Control',
    metaTitle: 'Restaurant Inventory Management Software Nepal | MPOS',
    description:
      'MPOS inventory covers purchase invoices, returns, stock adjustment, warehouse-to-warehouse transfers, reorder alerts, recipes and stock valuation.',
    keywords: [
      'inventory management software nepal',
      'restaurant stock management software',
      'purchase and stock software nepal',
      'recipe cost software restaurant',
      'reorder level stock nepal',
    ],
    intro:
      'Stock that only lives in a purchase file never matches what was sold. MPOS holds purchases, transfers, adjustments and recipe consumption against the same items your bills draw from.',
    sections: [
      {
        title: 'Purchasing that reaches stock',
        body: 'A purchase invoice in MPOS is not a note for later. Posting it moves stock, updates valuation and creates the accounting entry underneath.',
        items: [
          'Purchase invoices with line grid, payments and posting',
          'Purchase returns against the original bill',
          'Opening stock per fiscal year with carry-forward',
          'Supplier records held with the stock',
        ],
      },
      {
        title: 'Warehouses and transfers',
        body: 'Businesses with more than one location need to know where stock is, not just how much exists. MPOS carries warehouses as a first-class concept.',
        items: [
          'Multi-warehouse stock',
          'Warehouse-to-warehouse transfers with confirmation',
          'Stock adjustment against a count sheet',
          'Stock ledger per item and per location',
        ],
      },
      {
        title: 'Recipes and what a dish actually costs',
        body: 'For food businesses, stock only makes sense when it is connected to the dish. MPOS carries bill-of-materials recipe lines so selling a dish consumes its ingredients.',
        items: [
          'Recipe (BOM) lines per product',
          'Four product types: raw, inventory, service and consumable',
          'Consumption tracked when the item is sold',
          'Recipe sourcing report',
          'Wastage and adjustment recorded, not hidden',
        ],
      },
      {
        title: 'Knowing before you run out',
        body: 'Reports are built to answer the questions a manager actually asks at 6pm on a Friday.',
        items: [
          'Reorder report against configured levels',
          'Stock valuation and stock summary',
          'Stock ledger with movement history',
          'Consumption and item-wise purchase reporting',
        ],
      },
    ],
    faq: [
      {
        q: 'Does MPOS track stock across more than one location?',
        a: 'Yes. Warehouses are supported, with warehouse-to-warehouse transfers that must be confirmed, so stock is held against a location rather than in a single unnamed total.',
      },
      {
        q: 'Can MPOS cost a dish from its recipe?',
        a: 'Yes. Products carry bill-of-materials recipe lines, so selling a dish consumes its ingredients and the recipe sourcing report shows how a dish is built from stock.',
      },
      {
        q: 'How do I correct a stock count?',
        a: 'Stock adjustment is raised against a count sheet and posted. It is a numbered document with its own audit trail rather than an edit to a figure.',
      },
      {
        q: 'Can I see when an item needs reordering?',
        a: 'A reorder report lists items against their configured levels, alongside stock summary, valuation and the movement ledger.',
      },
      {
        q: 'Does inventory connect to the accounting?',
        a: 'Yes. Double-entry accounting runs underneath the system, with automatic ledgers for parties, customers and payment modes. Stock adjustment posting to accounts is opt-in rather than automatic, so you control when it happens.',
      },
    ],
    links: [
      { href: '/inventory-management-software/', label: 'Inventory Software Nepal' },
      { href: '/features/sales-reports/', label: 'Sales Reports' },
      { href: '/use-cases/retail-stores/', label: 'For Retail Shops' },
      { href: '/products/masterpos/', label: 'MPOS Restaurant' },
    ],
  },
  {
    slug: 'vat-compliance',
    eyebrow: 'MPOS FEATURE · COMPLIANCE',
    h1: 'VAT, Accounts and IRD Reporting',
    metaTitle: 'VAT & IRD Reporting Software Nepal | MPOS',
    description:
      'MPOS produces VAT sales, purchase and summary reports in Nepal IRD format, with PAN and VAT bill types, audit trail, trial balance and profit and loss.',
    keywords: [
      'vat software nepal',
      'ird billing software nepal',
      'vat report software nepal',
      'accounting software nepal',
      'trial balance software nepal',
    ],
    intro:
      'MPOS carries double-entry accounting underneath the billing, and produces VAT reports in the format the Inland Revenue Department expects, so the month-end pack comes from the same data you billed from.',
    sections: [
      {
        title: 'VAT reports in IRD format',
        body: 'The reports an accountant asks for are generated from the transactions rather than rebuilt in a spreadsheet.',
        items: [
          'VAT sales and VAT purchase reports',
          'VAT sales return and purchase return reports',
          'VAT summary for the period',
          'Tax register and audit trail',
          'Materialized view for reporting',
        ],
      },
      {
        title: 'PAN and VAT on the same bill',
        body: 'MPOS applies the Nepali rule directly: a PAN bill carries zero tax, a VAT bill carries 13 percent on VAT-applicable lines, and lines can mix within one bill.',
        items: [
          'PAN bill type — zero tax',
          'VAT bill type — 13% on VAT-applicable lines',
          'Mixed lines handled within one bill',
          'Company and tax settings held centrally',
        ],
      },
      {
        title: 'Real accounting underneath',
        body: 'Because accounting is double-entry rather than a reporting layer bolted on, the numbers your reports show are the numbers your books hold.',
        items: [
          'Chart of accounts with groups, ledgers and sub-ledgers',
          'Payment, receipt and journal vouchers',
          'Bank and party reconciliation',
          'Trial balance, profit and loss, balance sheet',
          'Cash book, bank book and party ledger',
        ],
      },
      {
        title: 'Fiscal year and audit trail',
        body: 'Nepali businesses run to a fiscal year, and MPOS treats it as structure rather than a date filter.',
        items: [
          'Fiscal years created and set current',
          'Opening stock and balances per fiscal year',
          'Year-end close and carry-forward',
          'Audit log with per-record change history',
        ],
      },
    ],
    faq: [
      {
        q: 'Does MPOS produce VAT reports in Nepal IRD format?',
        a: 'Yes. MPOS provides VAT sales, VAT purchase, VAT return, VAT summary, tax register and audit trail reports, generated from the transactions rather than assembled separately.',
      },
      {
        q: 'How does MPOS handle PAN versus VAT billing?',
        a: 'A PAN bill carries zero tax and a VAT bill carries 13 percent on VAT-applicable lines, and the two can be mixed within a single bill. This rule is applied by the system rather than by the cashier.',
      },
      {
        q: 'Does MPOS have real accounting or just sales reports?',
        a: 'Double-entry accounting runs underneath the system, with a chart of accounts, payment, receipt and journal vouchers, reconciliation, trial balance, profit and loss and balance sheet.',
      },
      {
        q: 'Can MPOS work with Nepal’s fiscal year?',
        a: 'Yes. Fiscal years can be created and set current, opening stock and balances are held per fiscal year, and year-end close and carry-forward are separate, deliberate processes.',
      },
      {
        q: 'Is there an audit trail if a figure changes?',
        a: 'Yes. Documents are voided or cancelled rather than deleted, and the audit log keeps per-record change history so a corrected entry remains explainable.',
      },
    ],
    links: [
      { href: '/ird-approved-billing-software-nepal/', label: 'IRD Approved Billing Software' },
      { href: '/features/billing-payments/', label: 'Billing & Payments' },
      { href: '/blog/vat-billing-nepal-restaurants/', label: 'VAT & Bill Numbering Guide' },
      { href: '/billing-software-nepal/', label: 'Billing Software Nepal' },
    ],
  },
  {
    slug: 'sales-reports',
    eyebrow: 'MPOS FEATURE · REPORTING',
    h1: 'Sales Reports and Business Analytics',
    metaTitle: 'Restaurant Sales Report & Analytics Software | MPOS Nepal',
    description:
      'MPOS sales reports cover sales book, item-wise sales, profitability, ranking, forecast and collections, each drillable from summary down to the transaction.',
    keywords: [
      'sales report software nepal',
      'restaurant analytics software',
      'sales forecasting software nepal',
      'pos reporting dashboard',
      'daily sales report software',
    ],
    intro:
      'A daily total tells you the shop was busy. MPOS reports tell you what was busy, what made money and what is likely to happen next — and every summary drills down to the transaction behind it.',
    sections: [
      {
        title: 'Sales, from summary to line',
        body: 'Every summary is drillable. That is the difference between a number you can quote and a number you can defend.',
        items: [
          'Sales book and sales summary',
          'Item-wise and collection reporting',
          'Sales profitability and sales ranking',
          'Sales returns against the period',
          'Sales forecast',
        ],
      },
      {
        title: 'The kitchen and stock view',
        body: 'Operational reports answer why the sales figure looks the way it does.',
        items: [
          'KOT history, cancelled KOTs and KOT timeline',
          'Stock summary, ledger and valuation',
          'Reorder report',
          'Recipe sourcing and consumption',
          'Purchase book and item-wise purchase',
        ],
      },
      {
        title: 'The money view',
        body: 'Accounts reporting sits alongside operational reporting instead of in a different system.',
        items: [
          'Cash book and bank book',
          'Ledger, party ledger and debtors/creditors',
          'Trial balance, profit and loss, balance sheet',
          'Bank reconciliation and balance confirmation',
          'TDS register and journal register',
        ],
      },
      {
        title: 'How reports are built',
        body: 'MPOS reports follow one pattern throughout, so learning one teaches you the rest.',
        items: [
          'Date range and entity filters',
          'Summary first, drilldown to detail',
          'Export and print actions',
          'Permission-gated by module, feature and action',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I drill from a summary into the actual transactions?',
        a: 'Yes. Every summary report in MPOS drills down to the detail behind it, so a sales figure can be opened and read rather than taken on trust.',
      },
      {
        q: 'Does MPOS forecast sales?',
        a: 'A sales forecast report is included alongside sales book, summary, item-wise, collection, profitability and ranking reports.',
      },
      {
        q: 'Can reports be exported?',
        a: 'Reports support export and print actions, and MPOS also provides bulk Excel import and export utilities for moving data out of the system.',
      },
      {
        q: 'Who can see which reports?',
        a: 'Access is controlled by module, feature and action, so permissions can be set per report area — view, create, edit, delete, print or approve — for each role.',
      },
      {
        q: 'Can I compare performance across branches?',
        a: 'MPOS carries company and branch structure, so multi-location businesses can report per branch rather than only on a combined total.',
      },
    ],
    links: [
      { href: '/features/vat-compliance/', label: 'VAT & Accounts Reporting' },
      { href: '/features/inventory-stock/', label: 'Inventory Reports' },
      { href: '/mpos/', label: 'MPOS Software Suite' },
      { href: '/contact/', label: 'Request a Demo' },
    ],
  },
  {
    slug: 'hr-payroll',
    eyebrow: 'MPOS FEATURE · WORKFORCE',
    h1: 'Attendance, Leave and Payroll',
    metaTitle: 'Payroll & Attendance Software Nepal | MPOS',
    description:
      'MPOS payroll covers employees, contracts, attendance and shifts, leave approval, salary structure, advances, payroll runs and payslips with bank export.',
    keywords: [
      'payroll software nepal',
      'attendance software nepal',
      'salary processing software nepal',
      'leave management software nepal',
      'hr software nepal',
    ],
    intro:
      'Payroll is the month-end job nobody wants to do twice. MPOS calculates salary from verified attendance and a defined salary structure, reviews it before release, and produces payslips with a bank export.',
    sections: [
      {
        title: 'People and time',
        body: 'Salary is attendance plus structure. MPOS keeps both in one place so the calculation is a consequence of the records rather than a separate spreadsheet.',
        items: [
          'Employee profiles, contracts and departments',
          'Daily check-in and attendance marking',
          'Monthly attendance review, finalize and reopen',
          'Shifts and shift rosters, individually or in bulk',
          'Leave requests with approve, reject and cancel',
        ],
      },
      {
        title: 'Salary structure',
        body: 'Earnings and deductions are defined once and applied consistently, so a change in structure does not require rebuilding the calculation.',
        items: [
          'Salary components and salary structure',
          'Apply-all for structure changes',
          'Paid leave handled from the attendance record',
          'Advances and recovery tracked transparently',
        ],
      },
      {
        title: 'The payroll run',
        body: 'A deliberate sequence rather than a single button, so mistakes are caught before money moves.',
        items: [
          'Calculate from verified attendance',
          'Review and recompute',
          'Approve, then pay',
          'Payslip generation',
          'Bank account export',
          'Exit settlement when someone leaves',
        ],
      },
      {
        title: 'Reporting',
        body: 'The register your accountant asks for comes out of the same run.',
        items: [
          'Attendance register',
          'Payroll sheet',
          'Advances report',
          'Payroll reports alongside operational reports',
        ],
      },
    ],
    faq: [
      {
        q: 'Can payroll run inside MPOS or on its own?',
        a: 'MPOS HR and payroll can run as part of the business suite or standalone for organisations that only need HR and payroll, because the modules are licensed separately.',
      },
      {
        q: 'How is salary calculated?',
        a: 'Salary is calculated from the verified monthly attendance record and the defined salary structure, including earnings, allowances, paid leave, deductions and advances.',
      },
      {
        q: 'Can I review payroll before paying it?',
        a: 'Yes. The run moves through calculate, review and recompute before approval and payment, so the figures can be checked before any money is released.',
      },
      {
        q: 'Are payslips produced automatically?',
        a: 'Payslips are generated as part of the payroll run, and bank account export is available for businesses that pay through a bank.',
      },
      {
        q: 'Does MPOS handle staff advances?',
        a: 'Yes. Advances are recorded with their recovery, reported separately, and visible during the payroll run so deductions are applied correctly.',
      },
    ],
    links: [
      { href: '/payroll-software-nepal/', label: 'Payroll Software Nepal' },
      { href: '/products/hr-payroll/', label: 'MPOS HR & Payroll' },
      { href: '/features/sales-reports/', label: 'Payroll Reports' },
      { href: '/contact/', label: 'Request a Demo' },
    ],
  },
  {
    slug: 'customers-loyalty',
    eyebrow: 'MPOS FEATURE · CUSTOMERS',
    h1: 'Customers, Members and Discount Offers',
    metaTitle: 'Customer & Loyalty Management Software Nepal | MPOS',
    description:
      'MPOS keeps customer and supplier records with visit history, points redemption and members, plus configurable discount offers applied at order level.',
    keywords: [
      'customer management software nepal',
      'loyalty points software nepal',
      'membership software nepal',
      'discount offer software restaurant',
      'customer records pos nepal',
    ],
    intro:
      'A customer record that only holds a name is wasted. MPOS keeps parties as members with points, redemption and history, and lets discount offers be configured once and applied at the till.',
    sections: [
      {
        title: 'One record per customer',
        body: 'Parties in MPOS cover suppliers and customers, with members as the loyalty-facing side of the same record.',
        items: [
          'Customer and supplier records together',
          'Member status and membership tracking',
          'Points earned and redeemed against the record',
          'Visit history available at the counter',
          'Customer balances visible when billing',
        ],
      },
      {
        title: 'Discount offers you configure once',
        body: 'Offers are set up as objects with an active toggle, then applied to an order at the till rather than remembered by a cashier.',
        items: [
          'Discount offers with active toggle',
          'Applied at order level',
          'Manual discount alongside offer discounts',
          'Every discount visible in the sales record',
        ],
      },
      {
        title: 'Why this matters for repeat trade',
        body: 'Knowing who came back, what they bought and what they redeemed is the raw material for any retention decision — and it is data a notebook never produces.',
        items: [
          'Identify returning customers',
          'See what repeat customers actually buy',
          'Reward the customers who drive the most trade',
          'Decide offers from records instead of impressions',
        ],
      },
      {
        title: 'Permissions and privacy',
        body: 'Customer data is only useful to the people who need it. MPOS permissions are set per module, feature and action.',
        items: [
          'Role-based access to customer records',
          'Action-level permissions: view, create, edit, delete, print, approve',
          'Audit log with per-record change history',
          'Company and branch separation',
        ],
      },
    ],
    faq: [
      {
        q: 'Does MPOS have a loyalty or points system?',
        a: 'Yes. Customers can be held as members with points earned and redeemed against the record, and membership status tracked alongside visit history.',
      },
      {
        q: 'Can I set up promotional discounts?',
        a: 'Yes. Discount offers are configured as records with an active toggle and applied at order level, alongside manual discounts where a cashier needs one.',
      },
      {
        q: 'Can I see a customer’s history when they are at the counter?',
        a: 'The customer record carries visit history and balances, so a cashier can see who the customer is and what they have bought before settling the bill.',
      },
      {
        q: 'Are customer records shared across branches?',
        a: 'MPOS carries company and branch structure with role-based permissions, so access to customer records can be scoped rather than open to everyone.',
      },
      {
        q: 'Can suppliers and customers be held in the same place?',
        a: 'Yes. Parties cover suppliers, and the member flag turns the same record into a loyalty-facing customer record with points and redemption.',
      },
    ],
    links: [
      { href: '/products/masterpos/', label: 'MPOS Restaurant' },
      { href: '/features/order-management/', label: 'Order Management' },
      { href: '/use-cases/restaurants-cafes/', label: 'For Restaurants & Cafés' },
      { href: '/contact/', label: 'Request a Demo' },
    ],
  },
  // QR menu: confirmed by the product owner (2026-12-23). Not yet reflected in
  // MASTERPOS_REFERENCE.md, which still only documents FonePay payment QR.
  // Verified facts: built into MPOS, automatic sync with POS items/prices, and
  // two modes (view-only vs scan-to-order) depending on setup.
  {
    slug: 'qr-menu',
    eyebrow: 'MPOS FEATURE · QR MENU',
    h1: 'QR Menu',
    metaTitle: 'QR Menu Software with Live Menu Sync | MPOS',
    description:
      'MPOS built-in QR menu: guests scan to browse a live menu that syncs with your POS prices — view-only or scan-to-order setup, no PDF to update.',
    keywords: [
      'qr menu software nepal',
      'qr code menu for restaurant',
      'digital menu nepal',
      'pos with qr menu',
      'qr menu system',
    ],
    intro:
      'A code on the table opens your live menu — the same items and prices the POS bills from. Guests can browse it, or send the order straight into MPOS, depending on how you set it up.',
    sections: [
      {
        title: 'One menu, edited once',
        body: 'The scanned menu is not a file someone uploaded — it reads from the same item and price list your cashiers bill from. A change made in MPOS is what guests see the next time they scan, which is the only reliable way to keep a menu and a bill in agreement.',
        items: [
          'Change a price in MPOS and the scanned menu shows it — nothing to upload',
          'Add or remove an item in MPOS and the menu follows without a reprint',
          'Categories and item names come from the list the cashiers already use',
          'The bill and the menu cannot disagree, because there is one list',
        ],
      },
      {
        title: 'Two ways guests use it',
        body: 'The same live menu can be served in two modes, and which one you choose depends on how your counter and floor already work. Start with view-only and move to scan-to-order when the floor is ready.',
        items: [
          'View only: the guest scans, browses, then orders with staff as usual',
          'Scan to order: the guest picks dishes and sends the order from the phone',
          'Orders sent from a phone join the same order book as waiter orders',
          'A table can mix phone orders and staff-taken orders without conflict',
        ],
      },
      {
        title: 'Codes where service happens',
        body: 'The code is the only physical part of the feature. Print it where decisions happen — every table, the counter, the takeaway bag — and keep it big enough to scan in the lighting of the room.',
        items: [
          'Every table, the counter, takeaway bags and delivery packaging',
          'Printed codes point at the live menu; reprinting is only needed if the code itself changes',
          'Test the scan at the actual table before printing a batch',
          'Keep a printed menu for guests without a smartphone or with a dead battery',
        ],
      },
      {
        title: 'What stays connected',
        body: 'A menu order is still an MPOS order. It reaches the kitchen, moves stock and lands in the same reports as everything else sold that day.',
        items: [
          'Order lines drive the KOT to the kitchen, same as waiter orders',
          'Sales from phone orders appear in the same sales-by-item report',
          'Stock movement is recorded against what was sold',
          'Discounts and offers apply the same way as at the counter',
        ],
      },
    ],
    table: {
      caption: 'QR menu modes',
      head: ['Mode', 'What the guest does', 'Where the order lands'],
      rows: [
        ['View only', 'Scans, browses the live menu, then orders with staff as usual', 'Counter or waiter order, exactly as today'],
        ['Scan to order', 'Scans, picks dishes and sends the order from the phone', 'The same order book — KOT, table and bill follow'],
      ],
    },
    faq: [
      {
        q: 'Do guests need an app to open the MPOS QR menu?',
        a: 'No. Any phone camera opens it — no app, no download, no sign-in. Nothing is installed on the guest’s phone.',
      },
      {
        q: 'Does the QR menu update when I change prices in MPOS?',
        a: 'Yes. The menu reads from the same item and price list the POS bills from, so a price changed in MPOS is what the next scan shows. There is no separate file to upload.',
      },
      {
        q: 'Can guests order directly from the QR menu?',
        a: 'Yes — scan-to-order setups send the order straight into MPOS, where it joins the normal order flow. View-only setups let guests browse and order with staff. Both read the same live menu.',
      },
      {
        q: 'What happens when a dish runs out?',
        a: 'Remove or stop the item in MPOS and it disappears from the scanned menu, so guests are not ordering something the kitchen cannot serve.',
      },
      {
        q: 'Is the QR menu a separate product?',
        a: 'No. It is built into MPOS and works from the menu data already in the system — there is no second menu to maintain.',
      },
    ],
    links: [
      { href: '/features/order-management/', label: 'Order Management' },
      { href: '/features/kot-kitchen/', label: 'KOT & Kitchen Display' },
      { href: '/blog/qr-code-menu-restaurant/', label: 'QR Menu Setup Guide' },
      { href: '/use-cases/restaurants-cafes/', label: 'For Restaurants & Cafés' },
      { href: '/products/masterpos/', label: 'MPOS Restaurant' },
    ],
  },
];

export const FEATURE_SLUGS = FEATURES.map((f) => f.slug);

export function getFeature(slug: string) {
  return FEATURES.find((f) => f.slug === slug);
}
