'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

/* The hero of the site is the product itself.

   Rather than a screenshot of a POS screen, this is a working miniature of one:
   pick a table, tap menu items onto the ticket, watch the VAT maths update,
   send a KOT to the kitchen and print the bill. The visitor gets the demo
   before they ever fill in a form.

   Everything here is deterministic per render and seeded from fixed data, so
   the server and the first client render agree. Randomness only ever happens
   inside an effect, after mount. */

type Cat = 'food' | 'drinks' | 'dessert';

type Item = { id: string; name: string; price: number; cat: Cat; tag?: string };

const MENU: Item[] = [
  { id: 'chowmin', name: 'Chicken Chowmin', price: 250, cat: 'food' },
  { id: 'veg-momo', name: 'Veg Momo', price: 180, cat: 'food' },
  { id: 'chk-momo', name: 'Chicken Momo', price: 220, cat: 'food', tag: 'Best seller' },
  { id: 'thukpa', name: 'Chicken Thukpa', price: 240, cat: 'food' },
  { id: 'sekuwa', name: 'Chicken Sekuwa', price: 380, cat: 'food' },
  { id: 'dal-bhat', name: 'Dal Bhat Set', price: 260, cat: 'food' },
  { id: 'paneer', name: 'Paneer Curry + Roti', price: 320, cat: 'food' },
  { id: 'chiya', name: 'Masala Chiya', price: 60, cat: 'drinks' },
  { id: 'lassi', name: 'Sweet Lassi', price: 150, cat: 'drinks' },
  { id: 'water', name: 'Mineral Water', price: 40, cat: 'drinks' },
  { id: 'coke', name: 'Coke · 300 ml', price: 90, cat: 'drinks' },
  { id: 'espresso', name: 'Espresso', price: 160, cat: 'drinks' },
  { id: 'kulfi', name: 'Kulfi', price: 140, cat: 'dessert' },
  { id: 'rasgulla', name: 'Rasgulla · 2 pc', price: 120, cat: 'dessert' },
];

const CATS: { id: Cat; label: string }[] = [
  { id: 'food', label: 'Food' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'dessert', label: 'Dessert' },
];

const SEATS = [2, 4, 4, 6, 2, 8, 4, 4, 6, 2, 4, 8];
const TABLES = SEATS.map((seats, i) => ({ id: i + 1, seats }));

type Line = { id: string; qty: number };
type Orders = Record<number, Line[]>;

/* Three tables are already mid-service so the screen reads as a busy
   restaurant the moment it loads, instead of an empty grid. */
const SEED: Orders = {
  4: [
    { id: 'chk-momo', qty: 2 },
    { id: 'chowmin', qty: 1 },
    { id: 'chiya', qty: 3 },
  ],
  7: [
    { id: 'dal-bhat', qty: 2 },
    { id: 'water', qty: 2 },
  ],
  11: [
    { id: 'thukpa', qty: 2 },
    { id: 'lassi', qty: 1 },
  ],
};

const VAT_RATE = 0.13;
const itemOf = (id: string) => MENU.find((m) => m.id === id)!;
const rs = (n: number) => `Rs ${n.toLocaleString('en-IN')}`;

const pad = (n: number) => String(n).padStart(2, '0');

export default function PosDemo() {
  const [table, setTable] = useState(4);
  const [orders, setOrders] = useState<Orders>(SEED);
  const [cat, setCat] = useState<Cat>('food');
  const [clock, setClock] = useState('');
  const [receipt, setReceipt] = useState<{ table: number; lines: { name: string; qty: number; price: number }[]; total: number } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const touchedRef = useRef(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* The clock is client-only: rendering a time on the server and again on the
     client is a guaranteed hydration mismatch, so it starts empty. */
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setClock(`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const lines = orders[table] ?? [];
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

  const add = (id: string, silent = false) => {
    if (!silent) claim();
    setOrders((prev) => {
      const current = prev[table] ?? [];
      const found = current.find((l) => l.id === id);
      const next = found
        ? current.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l))
        : [...current, { id, qty: 1 }];
      return { ...prev, [table]: next };
    });
    if (!silent) flash(`${itemOf(id).name} added to Table ${pad(table)}`);
  };

  const remove = (id: string) => {
    claim();
    setOrders((prev) => {
      const current = prev[table] ?? [];
      const next = current
        .map((l) => (l.id === id ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0);
      return { ...prev, [table]: next };
    });
  };

  const clearTable = () => {
    claim();
    setOrders((prev) => ({ ...prev, [table]: [] }));
    flash(`Table ${pad(table)} cleared`);
  };

  const sendKot = () => {
    claim();
    if (!count) return flash('Add an item first');
    flash(`KOT #${1200 + table} sent to kitchen · Table ${pad(table)}`);
  };

  const printBill = () => {
    claim();
    if (!count) return flash('Nothing to bill yet');
    setReceipt({
      table,
      lines: detailed.map((l) => ({ name: l.item.name, qty: l.qty, price: l.item.price })),
      total,
    });
  };

  const closeReceipt = () => {
    setReceipt(null);
    setOrders((prev) => ({ ...prev, [table]: [] }));
    flash(`Table ${pad(table)} settled · ready for the next order`);
  };

  /* Passive demo. Until the visitor touches anything the terminal keeps
     serving itself, so the hero is never a dead image for someone who only
     looks. The first real click switches it off for good. */
  useEffect(() => {
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let added = 0;
    const id = setInterval(() => {
      if (touchedRef.current || added >= 5) {
        clearInterval(id);
        return;
      }
      added += 1;
      const pick = MENU[Math.floor(Math.random() * MENU.length)];
      if (!pick) return;
      setOrders((prev) => {
        const current = prev[4] ?? [];
        const found = current.find((l) => l.id === pick.id);
        const next = found
          ? current.map((l) => (l.id === pick.id ? { ...l, qty: l.qty + 1 } : l))
          : [...current, { id: pick.id, qty: 1 }];
        return { ...prev, 4: next };
      });
    }, 2400);

    return () => clearInterval(id);
  }, []);

  const visible = MENU.filter((m) => m.cat === cat);

  return (
    <div className="pos" aria-label="Interactive MPOS restaurant terminal demo">
      <div className="pos-top">
        <span className="pos-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="pos-title">MPOS &middot; Restaurant Terminal</span>
        <span className="pos-state" data-live={touched || undefined}>
          <i aria-hidden="true" />
          {touched ? 'LIVE' : 'AUTO-DEMO'}
        </span>
        <span className="pos-clock">{clock || '--:--:--'}</span>
      </div>

      <div className="pos-tables" role="tablist" aria-label="Floor tables">
        {TABLES.map((t) => {
          const open = t.id === table;
          const qty = (orders[t.id] ?? []).reduce((sum, l) => sum + l.qty, 0);
          const occupied = qty > 0;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={open}
              className="pos-table"
              data-open={open || undefined}
              data-occupied={occupied || undefined}
              onClick={() => {
                claim();
                setTable(t.id);
                setReceipt(null);
              }}
            >
              <b>{pad(t.id)}</b>
              <small>{occupied ? `${qty} item${qty === 1 ? '' : 's'}` : `${t.seats} seats`}</small>
            </button>
          );
        })}
      </div>

      <div className="pos-work">
        <div className="pos-menu">
          <div className="pos-cats" role="tablist" aria-label="Menu categories">
            {CATS.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={cat === c.id}
                data-on={cat === c.id || undefined}
                onClick={() => {
                  claim();
                  setCat(c.id);
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="pos-items">
            {visible.map((m) => (
              <button
                key={m.id}
                type="button"
                className="pos-item"
                onClick={() => add(m.id)}
              >
                <span>{m.name}</span>
                <b>{rs(m.price)}</b>
                {m.tag ? <i>{m.tag}</i> : null}
              </button>
            ))}
          </div>
        </div>

        <div className="pos-ticket">
          <div className="pos-ticket-head">
            <span>
              Table <b>{pad(table)}</b>
            </span>
            <small>{count} item{count === 1 ? '' : 's'}</small>
            <button type="button" onClick={clearTable} disabled={!count}>
              Clear
            </button>
          </div>

          <ul className="pos-lines">
            {detailed.length === 0 && (
              <li className="pos-empty">
                No items yet.
                <small>Tap anything on the left to start the order.</small>
              </li>
            )}
            {detailed.map((l) => (
              <li key={l.id}>
                <span className="pos-qty">{l.qty}&times;</span>
                <span className="pos-name">{l.item.name}</span>
                <span className="pos-amt">{rs(l.item.price * l.qty)}</span>
                <button
                  type="button"
                  className="pos-minus"
                  aria-label={`Remove one ${l.item.name}`}
                  onClick={() => remove(l.id)}
                >
                  &minus;
                </button>
              </li>
            ))}
          </ul>

          <dl className="pos-totals">
            <div>
              <dt>Subtotal</dt>
              <dd>{rs(subtotal)}</dd>
            </div>
            <div>
              <dt>VAT 13%</dt>
              <dd>{rs(vat)}</dd>
            </div>
            <div className="pos-grand">
              <dt>Total</dt>
              <dd aria-live="polite">{rs(total)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="pos-bar">
        <span className="pos-hint">
          {touched ? 'This is the real MPOS workflow.' : 'Go on — tap an item. It is live.'}
        </span>
        <button type="button" className="pos-kot" onClick={sendKot}>
          Send KOT
        </button>
        <button type="button" className="pos-print" onClick={printBill}>
          Print Bill
        </button>
      </div>

      <div className="pos-toast" data-on={toast || undefined} role="status" aria-live="polite">
        {toast}
      </div>

      {receipt && (
        <div
          className="pos-receipt-veil"
          role="dialog"
          aria-modal="true"
          aria-label="Printed bill"
          onClick={closeReceipt}
        >
          <div className="pos-receipt" onClick={(e) => e.stopPropagation()}>
            <div className="pos-receipt-slot" aria-hidden="true" />
            <div className="pos-receipt-paper">
              <b className="pos-receipt-brand">MPOS DEMO RESTAURANT</b>
              <small>Indramarga-10, Pokhara 33700 &middot; VAT 300</small>
              <span className="pos-receipt-rule" />
              <div className="pos-receipt-meta">
                <span>Table {pad(receipt.table)}</span>
                <span>Bill #{8400 + receipt.table}</span>
              </div>
              <span className="pos-receipt-rule" />
              <ul>
                {receipt.lines.map((l) => (
                  <li key={l.name}>
                    <span>
                      {l.qty} &times; {l.name}
                    </span>
                    <span>{rs(l.qty * l.price)}</span>
                  </li>
                ))}
              </ul>
              <span className="pos-receipt-rule" />
              <div className="pos-receipt-total">
                <span>Total payable</span>
                <b>{rs(receipt.total)}</b>
              </div>
              <span className="pos-receipt-rule" />
              <small className="pos-receipt-thanks">Thank you · Dhanyabad</small>
              <span className="pos-receipt-stamp">PAID</span>
            </div>
            <button type="button" className="pos-receipt-close" onClick={closeReceipt}>
              Start next order &rarr;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
