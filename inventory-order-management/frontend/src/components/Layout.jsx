import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard", icon: GridIcon, end: true },
  { to: "/products", label: "Products", icon: BoxIcon },
  { to: "/customers", label: "Customers", icon: UserIcon },
  { to: "/orders", label: "Orders", icon: ReceiptIcon },
];

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-paper">
      <aside className="hidden w-64 flex-col bg-primary text-white md:flex">
        <div className="flex items-center gap-3 px-6 py-7">
          <LedgerMark />
          <div>
            <span className="block font-display text-[1.35rem] font-semibold leading-none tracking-tight">
              StockLedger
            </span>
            <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.16em] text-white/45">
              Inventory &amp; Orders
            </span>
          </div>
        </div>

        <div className="mx-6 h-px bg-white/10" />

        <nav className="flex-1 space-y-0.5 px-3 py-5">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 rounded-md py-2.5 pl-4 pr-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white/[0.07] text-white"
                    : "text-white/65 hover:bg-white/[0.04] hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`absolute left-0 top-1/2 h-4 w-[2.5px] -translate-y-1/2 rounded-full transition-colors ${
                      isActive ? "bg-accent" : "bg-transparent"
                    }`}
                  />
                  <Icon className="h-[17px] w-[17px] shrink-0" />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mx-6 h-px bg-white/10" />
        <div className="px-6 py-5">
          <p className="text-[11px] leading-relaxed text-white/35">
            Tracking products, customers, and order fulfillment in one ledger.
          </p>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border bg-primary px-4 py-3.5 text-white md:hidden">
          <div className="flex items-center gap-2.5">
            <LedgerMark small />
            <span className="font-display text-lg font-semibold">StockLedger</span>
          </div>
        </header>

        <nav className="flex items-center gap-1 overflow-x-auto border-b border-border bg-surface px-2 py-2 md:hidden">
          {navItems.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ${
                  isActive ? "bg-primary text-white" : "text-ink/60"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <main className="ledger-surface flex-1 px-4 py-6 md:px-10 md:py-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

function LedgerMark({ small }) {
  const size = small ? "h-8 w-8" : "h-10 w-10";
  return (
    <span
      className={`relative flex ${size} shrink-0 items-center justify-center rounded-full border-[1.5px] border-accent/70`}
    >
      <span className="absolute inset-[3px] rounded-full border border-white/15" />
      <span className="font-display text-sm font-semibold tracking-tight text-accent">
        SL
      </span>
    </span>
  );
}

function GridIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} {...props}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}
function BoxIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-4.5-9 4.5m18 0l-9 4.5m9-4.5v9l-9 4.5m0-9L3 7.5m9 4.5v9M3 7.5v9l9 4.5" />
    </svg>
  );
}
function UserIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} {...props}>
      <circle cx="12" cy="8" r="4" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </svg>
  );
}
function ReceiptIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6M9 12h6" />
    </svg>
  );
}
