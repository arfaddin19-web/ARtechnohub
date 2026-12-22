'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

/* A working miniature of the MPOS restaurant terminal.

   This is a replica of the real app, not a generic POS mockup: the module bar
   (Dashboard → Settings), the FY chip and avatar, the Order/Billing segmented
   toggle, the Floor Overview card with its Vacant / Occupied / Partially paid
   tiles and floor filters, and the order screen with its product grid and
   italic "Current Order" panel all mirror `MASTERPOS_REFERENCE.md` and the
   shipped UI. Table states are derived from the orders themselves, so closing
   a bill in Billing really does free the table.

   Server and first client render are identical: every value is fixed at module
   scope, and randomness only ever happens inside an effect after mount. */

type TableState = 'vacant' | 'occupied' | 'partial';

type Table = { id: string; floor: string };

type Cat = 'Starter' | 'Main Course' | 'Soft Drink' | 'Coffee & Shakes';

type Item = { id: string; name: string; cat: Cat; price: number; photo: string; badge?: string };

type Line = { id: string; qty: number };
type Orders = Record<string, Line[]>;

const MODULES = [
  'Dashboard', 'POS', 'Masters', 'Transactions', 'Reports',
  'Accounts', 'Payroll', 'Users', 'Utilities', 'Settings',
];

const TABLES: Table[] = [
  { id: 'Takeaway', floor: 'Takeaway' },
  { id: 'F-1', floor: 'First Floor' },
  { id: 'F-2', floor: 'First Floor' },
  { id: 'F-3', floor: 'First Floor' },
  { id: 'F-4', floor: 'First Floor' },
  { id: 'G-1', floor: 'Ground Floor' },
  { id: 'G-2', floor: 'Ground Floor' },
  { id: 'G-3', floor: 'Ground Floor' },
  { id: 'G-4', floor: 'Ground Floor' },
  { id: 'R-1', floor: 'Rooftop' },
  { id: 'R-2', floor: 'Rooftop' },
  { id: 'R-3', floor: 'Rooftop' },
  { id: 'S-1', floor: 'Second Floor' },
  { id: 'S-2', floor: 'Second Floor' },
  { id: 'S-3', floor: 'Second Floor' },
];

const FLOORS = ['First Floor', 'Ground Floor', 'Rooftop', 'Second Floor'];

/* Order numbers and open-times are the ones on screen in the real app, so the
   tiles read exactly like a live service. Tables the visitor opens themselves
   get a fresh number. */
const ORDER_NO: Record<string, string> = {
  Takeaway: '#ORD-10730', 'F-1': '#ORD-10732', 'F-3': '#ORD-10731', 'G-4': '#ORD-10729',
};
const OPEN_SINCE: Record<string, string> = {
  Takeaway: '23h 27m', 'F-1': '9h 32m', 'F-3': '11h 5m', 'G-4': '23h 28m',
};
const PARTIAL = new Set(['Takeaway', 'G-4']);

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=260&h=180&q=65`;

const MENU: Item[] = [
  { id: 'cafe-latte', name: 'Cafe Latte', cat: 'Coffee & Shakes', price: 200, photo: photo('1509042239860-f550ce710b93'), badge: 'RECIPE' },
  { id: 'cappuccino', name: 'Cappuccino', cat: 'Coffee & Shakes', price: 200, photo: photo('1497935586351-b67a49e012bf') },
  { id: 'americano', name: 'Americano Double', cat: 'Coffee & Shakes', price: 140, photo: photo('1512568400610-62da28bc8a13') },
  { id: 'iced-latte', name: 'Iced Latte', cat: 'Coffee & Shakes', price: 220, photo: photo('1461023058943-07fcbe16d735') },
  { id: 'blueberry-shake', name: 'Blueberry shake', cat: 'Coffee & Shakes', price: 250, photo: photo('1553530666-ba11a7da3888') },
  { id: 'chicken-momo', name: 'Chicken MoMo', cat: 'Starter', price: 160, photo: photo('1534422298391-e4f8c172dddb') },
  { id: 'veg-momo', name: 'Veg Momo', cat: 'Starter', price: 140, photo: photo('1496116218417-1a781b1c416c') },
  { id: 'chowmein', name: 'Chicken Chowmein', cat: 'Starter', price: 160, photo: photo('1585032226651-759b368d7246') },
  { id: 'burger', name: 'Chicken Burger', cat: 'Starter', price: 300, photo: photo('1568901346375-23c9450c58cd') },
  { id: 'biryani', name: 'Chicken Biryani', cat: 'Main Course', price: 400, photo: photo('1563379091339-03b21ab4a4f8'), badge: 'RECIPE' },
  { id: 'thukpa', name: 'Chicken Thukpa', cat: 'Main Course', price: 240, photo: photo('1569718212165-3a8278d5f624') },
  { id: 'curry', name: 'Chicken Curry', cat: 'Main Course', price: 380, photo: photo('1596797038530-2c107229654b') },
  { id: 'coke', name: 'Coke', cat: 'Soft Drink', price: 80, photo: photo('1622483767028-3f66f32aef97'), badge: '355mL' },
  { id: 'fanta', name: 'Fanta', cat: 'Soft Drink', price: 80, photo: photo('1624517452488-04869289c4ca'), badge: '355mL' },
  { id: 'lemon-tea', name: 'Lemon Tea', cat: 'Soft Drink', price: 40, photo: photo('1621263764928-df1444c5e859') },
];

const CATS: Array<'All Items' | Cat> = ['All Items', 'Starter', 'Main Course', 'Soft Drink', 'Coffee & Shakes'];

const SEED: Orders = {
  Takeaway: [{ id: 'blueberry-shake', qty: 1 }, { id: 'coke', qty: 2 }],
  'F-1': [{ id: 'chowmein', qty: 1 }, { id: 'coke', qty: 1 }],
  'F-3': [{ id: 'biryani', qty: 2 }, { id: 'burger', qty: 1 }],
  'G-4': [{ id: 'lemon-tea', qty: 2 }, { id: 'coke', qty: 1 }],
};

const VAT_RATE = 0.13;
const itemOf = (id: string) => MENU.find((m) => m.id === id)!;
const rs = (n: number) => `Rs. ${n.toLocaleString('en-IN')}`;

const Icon = ({ d, ...rest }: { d: string } & React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
    <path d={d} />
  </svg>
);

export default function PosDemo() {
  const [view, setView] = useState<'floor' | 'order' | 'billing'>('floor');
  const [tableId, setTableId] = useState('F-3');
  const [floorFilter, setFloorFilter] = useState('All');
  const [cat, setCat] = useState<'All Items' | Cat>('All Items');
  const [query, setQuery] = useState('');
  const [covers, setCovers] = useState(2);
  const [orders, setOrders] = useState<Orders>(SEED);
  const [touched, setTouched] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ table: string; lines: { name: string; qty: number; price: number }[]; total: number } | null>(null);
  const [spin, setSpin] = useState(false);

  const touchedRef = useRef(false);
  const autoCount = useRef(0);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const linesOf = (id: string): Line[] => orders[id] ?? [];
  const stateOf = (id: string): TableState =>
    linesOf(id).length === 0 ? 'vacant' : PARTIAL.has(id) ? 'partial' : 'occupied';

  const orderNo = (id: string) =>
    ORDER_NO[id] ?? `#ORD-${10740 + Math.max(0, TABLES.findIndex((t) => t.id === id))}`;

  const lines = linesOf(tableId);
  const detailed = useMemo(
    () => lines.map((l) => ({ ...l, item: itemOf(l.id) })),
    [lines],
  );
  const subtotal = detailed.reduce((sum, l) => sum + l.item.price * l.qty, 0);
  const vat = Math.round(subtotal * VAT_RATE);
  const total = subtotal + vat;
  const count = detailed.reduce((sum, l) => sum + l.qty, 0);

  const flash = (msg: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(msg);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  };

  useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  const claim = () => {
    touchedRef.current = true;
    setTouched(true);
  };

  const addLine = (id: string, silent = false) => {
    if (!silent) claim();
    setOrders((prev) => {
      const current = prev[tableId] ?? [];
      const found = current.find((l) => l.id === id);
      const next = found
        ? current.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l))
        : [...current, { id, qty: 1 }];
      return { ...prev, [tableId]: next };
    });
    if (!silent) flash(`${itemOf(id).name} added to ${tableId}`);
  };

  const removeLine = (id: string) => {
    claim();
    setOrders((prev) => {
      const current = prev[tableId] ?? [];
      const next = current.map((l) => (l.id === id ? { ...l, qty: l.qty - 1 } : l)).filter((l) => l.qty > 0);
      return { ...prev, [tableId]: next };
    });
  };

  const openTable = (id: string) => {
    claim();
    setTableId(id);
    setCat('All Items');
    setQuery('');
    setView('order');
  };

  const clearOrder = () => {
    claim();
    setOrders((prev) => ({ ...prev, [tableId]: [] }));
    flash(`${tableId} order cancelled`);
  };

  const sendKot = () => {
    claim();
    if (!count) return flash('Add a product first');
    flash(`KOT sent to kitchen · ${tableId}`);
  };

  const printBill = () => {
    claim();
    if (!count) return flash('Nothing to bill yet');
    setReceipt({
      table: tableId,
      lines: detailed.map((l) => ({ name: l.item.name, qty: l.qty, price: l.item.price })),
      total,
    });
  };

  const closeBill = (id: string) => {
    claim();
    setOrders((prev) => ({ ...prev, [id]: [] }));
    flash(`${id} billed and closed`);
  };

  const closeReceipt = () => {
    const id = receipt?.table;
    setReceipt(null);
    if (id) {
      setOrders((prev) => ({ ...prev, [id]: [] }));
      setView('floor');
      flash(`${id} settled · table is free`);
    }
  };

  /* Auto-demo. If nobody touches the terminal it opens a table by itself, then
     keeps the ticket moving, so a visitor who only watches still sees the
     flow. The first real interaction stops it for good. */
  useEffect(() => {
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => {
      if (touchedRef.current) return;
      setTableId('F-3');
      setCat('All Items');
      setQuery('');
      setView('order');
    }, 3400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (view !== 'order') return;
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let stopped = false;
    const id = setInterval(() => {
      if (touchedRef.current || stopped || autoCount.current >= 4) {
        clearInterval(id);
        return;
      }
      autoCount.current += 1;
      const pick = MENU[Math.floor(Math.random() * MENU.length)];
      setOrders((prev) => {
        const current = prev['F-3'] ?? [];
        const found = current.find((l) => l.id === pick.id);
        const next = found
          ? current.map((l) => (l.id === pick.id ? { ...l, qty: l.qty + 1 } : l))
          : [...current, { id: pick.id, qty: 1 }];
        return { ...prev, ['F-3']: next };
      });
    }, 1600);
    return () => { stopped = true; clearInterval(id); };
  }, [view]);

  const openOrders = TABLES.filter((t) => stateOf(t.id) !== 'vacant');
  const shownTables = TABLES.filter((t) =>
    floorFilter === 'All' ? true : t.floor === floorFilter,
  ).filter((t) => (t.id === 'Takeaway' ? floorFilter === 'All' : true));

  const visibleItems = MENU.filter(
    (m) => (cat === 'All Items' || m.cat === cat) &&
      (!query.trim() || m.name.toLowerCase().includes(query.trim().toLowerCase())),
  );

  const stateLabel: Record<TableState, string> = {
    vacant: 'Vacant', occupied: 'Occupied', partial: 'Partially paid',
  };

  return (
    <div className="mpos-app" aria-label="Interactive MPOS restaurant terminal demo">
      {/* ---- app chrome --------------------------------------------------- */}
      <div className="mpos-topbar">
        <span className="mpos-logo">
          <img src="/logo-mpos.png" alt="" width={26} height={23} aria-hidden="true" />
          <b>MPOS</b>
        </span>
        <span className="mpos-modules" aria-hidden="true">
          {MODULES.map((m) => <span key={m} data-on={m === 'POS' || undefined}>{m}</span>)}
        </span>
        <span className="mpos-user">
          <b className="mpos-fy">FY 83/84</b>
          <span className="mpos-avatar">A</span>
          <span className="mpos-name">Arfaddin</span>
          <Icon className="mpos-out" d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
        </span>
      </div>

      {/* ---- floor overview ---------------------------------------------- */}
      {view === 'floor' && (
        <div className="mpos-floor">
          <div className="mpos-seg" role="tablist" aria-label="Mode">
            <button type="button" role="tab" aria-selected="true" data-on>Order</button>
            <button type="button" role="tab" aria-selected="false"
              onClick={() => { claim(); setView('billing'); }}>Billing</button>
          </div>

          <section className="mpos-card">
            <header className="mpos-card-head">
              <div className="mpos-card-title">
                <h3>Floor Overview</h3>
                <p>Tap a table to open it</p>
              </div>
              <button type="button" className="mpos-refresh" aria-label="Refresh floor"
                data-spin={spin || undefined}
                onClick={() => { claim(); setSpin(true); setTimeout(() => setSpin(false), 600); flash('Floor refreshed'); }}>
                <Icon d="M21 12a9 9 0 1 1-3-6.7M21 3v6h-6" />
              </button>
              <ul className="mpos-legend">
                {(Object.keys(stateLabel) as TableState[]).map((s) => (
                  <li key={s} data-state={s}><i aria-hidden="true" />{stateLabel[s]}</li>
                ))}
              </ul>
              <button type="button" className="mpos-takeaway"
                onClick={() => openTable('Takeaway')}>Takeaway</button>
            </header>

            <div className="mpos-filters" role="tablist" aria-label="Floors">
              {[{ name: 'All', n: TABLES.filter((t) => t.id !== 'Takeaway').length },
                ...FLOORS.map((f) => ({ name: f, n: TABLES.filter((t) => t.floor === f).length }))].map((f) => (
                <button key={f.name} type="button" role="tab" aria-selected={floorFilter === f.name}
                  data-on={floorFilter === f.name || undefined}
                  onClick={() => { claim(); setFloorFilter(f.name); }}>
                  {f.name === 'All' ? 'All' : f.name}
                  <em>{f.n}</em>
                </button>
              ))}
            </div>

            <div className="mpos-grid">
              {shownTables.map((t) => {
                const st = stateOf(t.id);
                const ls = linesOf(t.id);
                const sum = ls.reduce((s, l) => s + itemOf(l.id).price * l.qty, 0);
                return (
                  <button key={t.id} type="button" className="mpos-tile" data-state={st}
                    data-hint={t.id === 'F-3' && !touched ? 'on' : undefined}
                    onClick={() => openTable(t.id)}>
                    <span className="mpos-tile-dot" aria-hidden="true" />
                    <b>{t.id}</b>
                    {st === 'vacant' ? (
                      <small>{t.floor}</small>
                    ) : (
                      <>
                        <small>{orderNo(t.id)}</small>
                        <small>{st === 'partial' ? 'Partial' : 'Open'} · {OPEN_SINCE[t.id] ?? 'just now'}</small>
                        <strong>{rs(sum)}</strong>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ---- billing ------------------------------------------------------- */}
      {view === 'billing' && (
        <div className="mpos-floor">
          <div className="mpos-seg" role="tablist" aria-label="Mode">
            <button type="button" role="tab" aria-selected="false"
              onClick={() => { claim(); setView('floor'); }}>Order</button>
            <button type="button" role="tab" aria-selected="true" data-on>Billing</button>
          </div>

          <section className="mpos-card">
            <header className="mpos-card-head">
              <div className="mpos-card-title">
                <h3>Open Bills</h3>
                <p>Close a bill to free the table</p>
              </div>
              <ul className="mpos-legend">
                <li data-state="occupied"><i aria-hidden="true" />Open</li>
                <li data-state="partial"><i aria-hidden="true" />Partially paid</li>
              </ul>
            </header>

            <table className="mpos-bills">
              <thead>
                <tr><th>Order</th><th>Table</th><th>Items</th><th>Amount</th><th><span className="visually-hidden">Action</span></th></tr>
              </thead>
              <tbody>
                {openOrders.length === 0 && (
                  <tr><td colSpan={5} className="mpos-bills-empty">No open bills — every table is clear.</td></tr>
                )}
                {openOrders.map((t) => {
                  const ls = linesOf(t.id);
                  const sum = ls.reduce((s, l) => s + itemOf(l.id).price * l.qty, 0);
                  const items = ls.reduce((s, l) => s + l.qty, 0);
                  return (
                    <tr key={t.id}>
                      <td>{orderNo(t.id)}</td>
                      <td><b>{t.id}</b></td>
                      <td>{items}</td>
                      <td className="mpos-bills-amt">{rs(sum)}</td>
                      <td className="mpos-bills-act">
                        <button type="button" onClick={() => closeBill(t.id)}>Close bill</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        </div>
      )}

      {/* ---- order screen -------------------------------------------------- */}
      {view === 'order' && (
        <div className="mpos-order">
          <div className="mpos-tools">
            <button type="button" className="mpos-back" onClick={() => { claim(); setView('floor'); }}>
              <Icon d="M19 12H5M12 19l-7-7 7-7" /> Floor
            </button>
            <label className="mpos-select">
              <span className="visually-hidden">Select table</span>
              <select value={tableId} onChange={(e) => { claim(); setTableId(e.target.value); }}>
                {TABLES.map((t) => <option key={t.id} value={t.id}>Table {t.id}</option>)}
              </select>
              <Icon d="M6 9l6 6 6-6" />
            </label>

            <span className="mpos-covers">
              Covers
              <button type="button" aria-label="Fewer covers"
                onClick={() => { claim(); setCovers((c) => Math.max(1, c - 1)); }}>−</button>
              <b>{covers}</b>
              <button type="button" aria-label="More covers"
                onClick={() => { claim(); setCovers((c) => Math.min(20, c + 1)); }}>+</button>
            </span>

            <button type="button" className="mpos-pill"
              onClick={() => { claim(); flash(`${openOrders.length} open orders right now`); }}>
              Open Orders ({openOrders.length})
            </button>

            <label className="mpos-search">
              <Icon d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3" />
              <span className="visually-hidden">Search product</span>
              <input value={query} onChange={(e) => { claim(); setQuery(e.target.value); }}
                placeholder="Search product" />
            </label>
          </div>

          <div className="mpos-cats" role="tablist" aria-label="Categories">
            {CATS.map((c) => (
              <button key={c} type="button" role="tab" aria-selected={cat === c}
                data-on={cat === c || undefined}
                onClick={() => { claim(); setCat(c); }}>
                {c}
                <em>{c === 'All Items' ? MENU.length : MENU.filter((m) => m.cat === c).length}</em>
              </button>
            ))}
          </div>

          <div className="mpos-body">
            <div className="mpos-products">
              {visibleItems.length === 0 && <p className="mpos-none">No product matches “{query}”.</p>}
              {visibleItems.map((m) => (
                <button key={m.id} type="button" className="mpos-product" onClick={() => addLine(m.id)}>
                  <span className="mpos-product-img">
                    <img src={m.photo} alt="" width={260} height={180} loading="eager" decoding="async" />
                    {m.badge && <em>{m.badge}</em>}
                  </span>
                  <b>{m.name}</b>
                  <small>{m.cat}</small>
                  <strong>Rs. {m.price}</strong>
                </button>
              ))}
            </div>

            <aside className="mpos-ticket">
              <h3>Current Order</h3>
              <div className="mpos-ticket-body">
                {detailed.length === 0 ? (
                  <p className="mpos-empty">No order started — tap a product to begin</p>
                ) : (
                  <ul>
                    {detailed.map((l) => (
                      <li key={l.id}>
                        <span className="mpos-qty">{l.qty}×</span>
                        <span className="mpos-item-name">{l.item.name}</span>
                        <span className="mpos-amt">{rs(l.item.price * l.qty)}</span>
                        <button type="button" className="mpos-minus"
                          aria-label={`Remove one ${l.item.name}`} onClick={() => removeLine(l.id)}>−</button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="mpos-ticket-foot">
                <div className="mpos-payable">
                  <span>Total payable</span>
                  <b aria-live="polite">{rs(total)}</b>
                </div>
                <div className="mpos-actions">
                  <button type="button" className="mpos-btn-ghost" onClick={clearOrder} disabled={!count}>
                    Cancel Order
                  </button>
                  <button type="button" className="mpos-btn-outline" onClick={sendKot}>Send KOT</button>
                  <button type="button" className="mpos-btn-gold" onClick={printBill}>Print Bill</button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}

      <div className="mpos-toast" data-on={toast || undefined} role="status" aria-live="polite">
        {toast}
      </div>

      {receipt && (
        <div className="mpos-receipt-veil" role="dialog" aria-modal="true" aria-label="Printed bill"
          onClick={closeReceipt}>
          <div className="mpos-receipt" onClick={(e) => e.stopPropagation()}>
            <div className="mpos-receipt-slot" aria-hidden="true" />
            <div className="mpos-receipt-paper">
              <b className="mpos-receipt-brand">MPOS DEMO RESTAURANT</b>
              <small>Indramarga-10, Pokhara 33700 &middot; VAT 300</small>
              <span className="mpos-receipt-rule" />
              <div className="mpos-receipt-meta">
                <span>Table {receipt.table}</span>
                <span>{orderNo(receipt.table)}</span>
              </div>
              <span className="mpos-receipt-rule" />
              <ul>
                {receipt.lines.map((l) => (
                  <li key={l.name}><span>{l.qty} &times; {l.name}</span><span>{rs(l.qty * l.price)}</span></li>
                ))}
              </ul>
              <span className="mpos-receipt-rule" />
              <div className="mpos-receipt-total"><span>Total payable</span><b>{rs(receipt.total)}</b></div>
              <span className="mpos-receipt-rule" />
              <small className="mpos-receipt-thanks">Thank you &middot; Dhanyabad</small>
              <span className="mpos-receipt-stamp">PAID</span>
            </div>
            <button type="button" className="mpos-receipt-close" onClick={closeReceipt}>
              Back to floor &rarr;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
