import { motion } from "framer-motion";
import {
  Wrench,
  ShoppingCart,
  User,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { useI18n } from "../lib/i18n";

export function Header1() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  const navItems = [
    { key: "nav.categories", href: "#categories" },
    { key: "nav.vehicleSearch", href: "#search" },
    { key: "nav.specialOffers", href: "#bestsellers" },
    { key: "nav.contact", href: "#footer" },
  ] as const;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0f1a]/95 backdrop-blur-md text-white">
      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:40px_40px]" />

      <div className="container relative mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        {/* LOGO */}
        <a href="/" className="group flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center border-2 border-white bg-white/5 shadow-[4px_4px_0px_0px_rgba(249,115,22,1)] transition-all group-hover:bg-[var(--orange)] group-hover:border-[var(--orange)]">
            <Wrench className="h-5 w-5 text-white" />
          </div>

          <div className="leading-none">
            <h1 className="text-xl font-black uppercase italic tracking-tight md:text-2xl">
              PIECES PRO
              <span className="text-[var(--orange)]">.</span>DZ
            </h1>

            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.35em] text-white/50">
              Auto Engineering
            </p>
          </div>
        </a>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="text-[11px] font-black uppercase tracking-[0.22em] text-white/80 transition-all hover:text-[var(--orange)]"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">
          {/* LOGIN */}
          <button className="hidden h-11 items-center gap-2 border-2 border-white px-4 text-[11px] font-black uppercase tracking-widest transition-all hover:bg-white hover:text-slate-900 md:inline-flex">
            <User className="h-4 w-4" />
            {t("nav.login")}
          </button>

          {/* CART */}
          <button className="relative flex h-11 w-11 items-center justify-center border-2 border-[var(--orange)] bg-[var(--orange)] text-white shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] transition-all hover:scale-105">
            <ShoppingCart className="h-4 w-4" />

            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#0a0f1a] text-[10px] font-black">
              0
            </span>
          </button>

          {/* CTA */}
          <button className="hidden h-11 items-center gap-2 border-2 border-white bg-white px-5 text-[11px] font-black uppercase italic text-slate-900 transition-all hover:border-[var(--orange)] hover:bg-[var(--orange)] hover:text-white xl:flex">
            Catalogue
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* MOBILE */}
          <button
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center border-2 border-white lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0 }}
          className="border-t border-white/10 bg-[#0a0f1a] lg:hidden"
        >
          <nav className="container mx-auto flex flex-col px-4 py-4">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 text-sm font-black uppercase tracking-widest text-white/90 transition-all hover:text-[var(--orange)] last:border-0"
              >
                {t(item.key)}
              </a>
            ))}

            <button className="mt-4 h-12 border-2 border-[var(--orange)] bg-[var(--orange)] text-xs font-black uppercase tracking-widest text-white">
              Voir Catalogue
            </button>
          </nav>
        </motion.div>
      )}
    </header>
  );
}