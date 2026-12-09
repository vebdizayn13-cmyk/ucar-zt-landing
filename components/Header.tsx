"use client";

import React, { useState } from "react";
import { Menu, PhoneCall, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";
import { UcarLogo } from "./UcarLogo";

interface HeaderProps {
  onOpenModal: (serviceName?: string) => void;
}

const NAV_LINKS = [
  { href: "#", label: "Головна", active: true },
  { href: "#services", label: "Послуги", active: false },
  { href: "#about", label: "Чому ми", active: false },
  { href: "#reviews", label: "Відгуки", active: false },
  { href: "#contacts", label: "Контакти", active: false },
];

export function Header({ onOpenModal }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#2A3819]/15 bg-[#EAE3CB]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
        <a href="#" className="focus:outline-none">
          <UcarLogo size={42} variant="light-bg" />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Головна навігація">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-semibold transition pb-0.5 ${
                link.active
                  ? "border-b-2 border-[#3B4D24] text-[#1F2617]"
                  : "text-[#4C5540] hover:text-[#1F2617]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={SITE_CONFIG.phoneHref}
            className="text-sm font-bold text-[#2A3819] hover:text-[#4C622E] transition"
          >
            {SITE_CONFIG.phoneShort}
          </a>
          <button
            type="button"
            onClick={() => onOpenModal()}
            className="rounded-md bg-[#4C622E] px-5 py-2.5 text-sm font-bold text-[#F4EFE0] shadow-sm transition hover:bg-[#3B4D24] active:scale-[0.98] cursor-pointer"
          >
            Записатися
          </button>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <a
            href={SITE_CONFIG.phoneHref}
            aria-label="Зателефонувати"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#2A3819]/20 bg-[#F4EFE0] text-[#2A3819]"
          >
            <PhoneCall className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Закрити меню" : "Відкрити меню"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#2A3819]/20 bg-[#F4EFE0] text-[#2A3819] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#2A3819]/15 bg-[#F4EFE0] px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded px-3 py-2 text-base font-semibold text-[#1F2617] hover:bg-[#EAE3CB]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenModal();
            }}
            className="w-full rounded-md bg-[#3B4D24] px-4 py-3 text-sm font-bold text-[#F4EFE0] cursor-pointer"
          >
            Записатися на СТО
          </button>
        </div>
      )}
    </header>
  );
}
