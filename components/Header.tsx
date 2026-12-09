"use client";

import React, { useState } from "react";
import { Clock, Instagram, MapPin, Menu, PhoneCall, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";
import { UcarLogo } from "./UcarLogo";

interface HeaderProps {
  onOpenModal: (serviceName?: string) => void;
}

const NAV_LINKS = [
  { href: "#services", label: "Послуги" },
  { href: "#about", label: "Чому ми" },
  { href: "#process", label: "Як працюємо" },
  { href: "#reviews", label: "Відгуки" },
  { href: "#contacts", label: "Контакти" },
];

export function Header({ onOpenModal }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      {/* Subtle dark top info bar instead of harsh full-width neon */}
      <div className="border-b border-white/10 bg-[#0d1115] text-zinc-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 py-2 text-xs font-medium">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#74D126]" />
              <span>{SITE_CONFIG.address} (Крошня)</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-zinc-400">
              <Clock className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
              <span>{SITE_CONFIG.hours}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition"
            >
              <Instagram className="h-3.5 w-3.5 text-zinc-400" />
              <span>{SITE_CONFIG.instagramHandle}</span>
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-bold text-white hover:text-[#85E038] transition"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#74D126]" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <div className="border-b border-white/10 bg-[#07090b]/94 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
          <a href="#" className="focus:outline-none">
            <UcarLogo size={44} />
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Головна навігація">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-zinc-300 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2.5 text-sm font-bold text-zinc-100 transition hover:border-white/35 hover:text-white"
            >
              <PhoneCall className="h-4 w-4 text-[#74D126]" />
              {SITE_CONFIG.phoneShort}
            </a>
            <button
              type="button"
              onClick={() => onOpenModal()}
              className="rounded-lg bg-[#74D126] px-4 py-2.5 text-sm font-extrabold text-[#07090b] transition hover:bg-[#85E038] active:scale-[0.98] cursor-pointer"
            >
              Записатися на СТО
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <a
              href={SITE_CONFIG.phoneHref}
              aria-label="Зателефонувати в СТО U.CAR.ZT"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#74D126]"
            >
              <PhoneCall className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Закрити меню" : "Відкрити меню"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0b0e11] px-4 py-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-base font-semibold text-zinc-200 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal();
                }}
                className="w-full rounded-lg bg-[#74D126] px-4 py-3 text-sm font-extrabold text-[#07090b] cursor-pointer"
              >
                Записатися на СТО
              </button>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-semibold text-zinc-200"
              >
                <Instagram className="h-4 w-4 text-[#74D126]" />
                Instagram {SITE_CONFIG.instagramHandle}
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
