"use client";

import React, { useState } from "react";
import { ArrowRight, Menu, PhoneCall, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";
import { UcarLogo } from "./UcarLogo";

interface HeaderProps {
  onOpenModal: (serviceName?: string) => void;
}

const NAV_LINKS = [
  { href: "#services", label: "Послуги" },
  { href: "#booking", label: "Запис" },
  { href: "#location", label: "Контакти" },
];

export function Header({ onOpenModal }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0A0B0E]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5">
        <a
          href="#"
          className="focus:outline-none focus-visible:ring-1 focus-visible:ring-white/70"
        >
          <UcarLogo size={36} />
        </a>

        <nav
          className="hidden lg:flex items-center gap-10"
          aria-label="Головна навігація"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9CA3AF] transition hover:text-[#F5F6F8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[#D1D5DB] transition hover:text-white"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#DC2626]" />
            <span>{SITE_CONFIG.phoneShort}</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenModal()}
            className="inline-flex items-center gap-2 border border-white/55 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F6F8] transition hover:bg-[#F5F6F8] hover:text-[#07080A] active:scale-[0.98] cursor-pointer"
          >
            <span>Записатися</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <a
            href={SITE_CONFIG.phoneHref}
            aria-label="Зателефонувати в СТО U.CAR.ZT"
            className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#101216] text-[#F5F6F8]"
          >
            <PhoneCall className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Закрити меню" : "Відкрити меню"}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#101216] text-[#F5F6F8] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0A0B0E] px-4 py-5 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#D1D5DB] hover:bg-white/[0.05] hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal();
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#F5F6F8] px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#07080A] cursor-pointer"
            >
              <span>Записатися на СТО</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
