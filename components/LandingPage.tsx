"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  PhoneCall,
  X,
} from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/lib/site-data";
import { BookingForm } from "./BookingForm";
import { Header } from "./Header";
import { UcarLogo } from "./UcarLogo";

function TelegramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M21.94 4.66a1.15 1.15 0 0 0-1.22-.18L2.64 11.73a1.1 1.1 0 0 0 .06 2.07l4.46 1.49 1.72 5.42a1.05 1.05 0 0 0 1.76.4l2.49-2.53 4.86 3.57a1.14 1.14 0 0 0 1.79-.67l3.15-15.4a1.13 1.13 0 0 0-.99-1.42Zm-4.01 3.74-8.17 7.36a.55.55 0 0 0-.16.31l-.35 2.66-.99-3.11a.55.55 0 0 1 .23-.63l9.21-5.85c.27-.17.51.17.23.26Z" />
    </svg>
  );
}

function ViberIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.35 2C6.9 2 3 5.56 3 10.75c0 2.74 1.15 5.14 3.16 6.77v3.12c0 .61.7.96 1.19.59l2.74-2.08c.72.16 1.48.25 2.26.25 5.45 0 9.65-3.56 9.65-8.65S17.8 2 12.35 2Zm4.71 12.1c-.21.58-1.18 1.08-1.64 1.14-.43.06-.97.08-1.57-.11a14.4 14.4 0 0 1-1.43-.53c-2.51-1.08-4.14-3.61-4.27-3.78-.12-.17-1.02-1.36-1.02-2.59s.65-1.84.88-2.09c.23-.25.5-.31.67-.31h.48c.15 0 .36-.06.56.43.21.5.7 1.71.76 1.84.06.13.1.28.02.45-.08.17-.12.28-.24.43-.12.15-.26.34-.37.45-.12.12-.25.26-.11.51.15.25.65 1.08 1.4 1.74.96.86 1.77 1.12 2.02 1.25.25.12.4.1.54-.06.15-.17.63-.73.8-.98.17-.25.33-.21.56-.12.23.08 1.46.69 1.71.81.25.12.42.19.48.29.06.1.06.6-.15 1.18Zm-2.16-7.65a.45.45 0 0 1 .45-.45 3.7 3.7 0 0 1 3.7 3.7.45.45 0 0 1-.9 0 2.8 2.8 0 0 0-2.8-2.8.45.45 0 0 1-.45-.45Zm.2 1.72a.45.45 0 0 1 .45-.45 1.9 1.9 0 0 1 1.9 1.9.45.45 0 0 1-.9 0 1 1 0 0 0-1-1 .45.45 0 0 1-.45-.45Z" />
    </svg>
  );
}

const HERO_SPECIALIZATIONS = [
  {
    code: "BMW · MINI",
    label: "Профільний сервіс",
    serviceTitle: "Ремонт двигунів та ГРМ",
  },
  {
    code: "TEXA 710R",
    label: "Кондиціонери R134a",
    serviceTitle: "Автокондиціонери (TEXA 710R)",
  },
  {
    code: "ZF 8HP",
    label: "Сервіс АКПП",
    serviceTitle: "АКПП та чистка форсунок",
  },
  {
    code: "ДІАГНОСТИКА",
    label: "Електроніка та ходова",
    serviceTitle: "Комп’ютерна діагностика",
  },
  {
    code: "КРОШНЯ",
    label: "вул. Танкістів, 1",
    href: "#location",
  },
];

const SERVICE_ARC_STYLE = [
  {
    code: "01",
    accent: "#A3E635",
    leftPx: 350,
    nodeX: 308,
    nodeY: 99,
    cardY: 44,
    elbow: true,
  },
  {
    code: "02",
    accent: "#F59E0B",
    leftPx: 415,
    nodeX: 354,
    nodeY: 148,
    cardY: 148,
    elbow: false,
  },
  {
    code: "03",
    accent: "#EF4444",
    leftPx: 460,
    nodeX: 400,
    nodeY: 252,
    cardY: 252,
    elbow: false,
  },
  {
    code: "04",
    accent: "#38BDF8",
    leftPx: 460,
    nodeX: 400,
    nodeY: 356,
    cardY: 356,
    elbow: false,
  },
  {
    code: "05",
    accent: "#2DD4BF",
    leftPx: 415,
    nodeX: 354,
    nodeY: 460,
    cardY: 460,
    elbow: false,
  },
  {
    code: "06",
    accent: "#FB923C",
    leftPx: 350,
    nodeX: 308,
    nodeY: 509,
    cardY: 564,
    elbow: true,
  },
];

const INSTAGRAM_HIGHLIGHTS = [
  {
    image: "/images/service-engine.jpg",
    alt: "Заміна комплекту ГРМ та обслуговування двигуна в СТО U.CAR.ZT",
  },
  {
    image: "/images/service-ac.jpg",
    alt: "Заправка та діагностика автокондиціонерів на станції TEXA 710R",
  },
  {
    image: "/images/service-diagnostics.jpg",
    alt: "Комп’ютерна діагностика електронних систем автомобіля",
  },
  {
    image: "/images/service-transmission.jpg",
    alt: "Обслуговування автоматичних коробок передач та форсунок",
  },
];

export function LandingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [inlineService, setInlineService] = useState("");
  const [showInteractiveMap, setShowInteractiveMap] = useState(false);

  function openBookingModal(serviceTitle = "") {
    setSelectedService(serviceTitle);
    setModalOpen(true);
  }

  function selectServiceForBooking(serviceTitle: string) {
    setInlineService(serviceTitle);
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    }
    if (modalOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  return (
    <div className="min-h-screen bg-[#07080A] text-[#F5F6F8]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-[#07080A]"
      >
        Перейти до основного вмісту
      </a>

      <Header onOpenModal={openBookingModal} />

      <main id="main-content">
        {/* 1. HERO: Dark Obsidian Studio + Right BMW Rear-3/4 + Left Minimalist Typography */}
        <section className="relative flex min-h-[calc(100svh-68px)] flex-col justify-between overflow-hidden bg-[#0E1013]">
          {/* Studio Car Visual */}
          <div className="relative h-64 sm:h-80 lg:absolute lg:inset-0 lg:h-auto">
            <img
              src="/images/hero-obsidian-bmw.jpg"
              alt="Чорний BMW M4 у темній студії автосервісу U.CAR.ZT"
              className="h-full w-full object-cover object-[75%_center] lg:object-right"
            />
            <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0B0C0F] via-[#0B0C0F]/75 via-42% to-transparent" />
            <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#0E1013] via-[#0E1013]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050608] to-transparent" />
          </div>

          {/* Hero Copy & Primary Client Actions */}
          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
            <div className="max-w-xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9CA3AF]">
                ПРОФІЛЬНИЙ АВТОСЕРВІС · ВУЛ. ТАНКІСТІВ, 1
              </p>

              <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-light uppercase leading-[1.1] tracking-[0.06em] text-[#F5F6F8]">
                СЕРВІС BMW
                <br />
                ТА ВСІХ МАРОК{" "}
                <span className="italic font-light text-white/85">
                  У ЖИТОМИРІ
                </span>
              </h1>

              {/* Two balanced, readable factual columns */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 max-w-lg text-xs sm:text-[13px] leading-relaxed text-[#B4BAC6]">
                <p>
                  Обслуговуємо BMW та інші легкові авто: діагностика, ГРМ,
                  АКПП ZF, ходова й кондиціонери TEXA 710R.
                </p>
                <p>
                  Приймаємо на Крошні з 09:00. Надішліть VIN у месенджер або
                  залиште заявку для розрахунку вартості.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openBookingModal()}
                  className="inline-flex h-12 items-center gap-3 border border-white/70 px-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5F6F8] transition hover:bg-[#F5F6F8] hover:text-[#07080A] active:scale-[0.98] cursor-pointer"
                >
                  <span>Записатися на сервіс</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex h-12 items-center gap-2.5 border border-white/15 bg-white/[0.03] px-5 text-xs font-medium tracking-[0.12em] text-[#E5E7EB] transition hover:border-white/45 hover:text-white"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-[#DC2626]" />
                  <span>{SITE_CONFIG.phoneShort}</span>
                </a>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF] mr-1">
                  Написати майстру:
                </span>
                <a
                  href={SITE_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-2 border border-white/15 bg-white/[0.03] px-3.5 text-[11px] font-medium tracking-wider text-[#E5E7EB] transition hover:border-[#229ED9] hover:text-white"
                >
                  <TelegramIcon className="h-3.5 w-3.5 text-[#29B6F6]" />
                  <span>Telegram</span>
                </a>
                <a
                  href={SITE_CONFIG.viberUrl}
                  className="inline-flex h-9 items-center gap-2 border border-white/15 bg-white/[0.03] px-3.5 text-[11px] font-medium tracking-wider text-[#E5E7EB] transition hover:border-[#7360F2] hover:text-white"
                >
                  <ViberIcon className="h-3.5 w-3.5 text-[#8B7CF6]" />
                  <span>Viber</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Specialization / Quick-Action Bar */}
          <div className="relative z-10 border-t border-white/[0.08] bg-[#050608]/95">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06]">
                {HERO_SPECIALIZATIONS.map((item) =>
                  item.href ? (
                    <a
                      key={item.code}
                      href={item.href}
                      className="col-span-2 sm:col-span-1 group flex flex-col items-center justify-center px-4 py-5 text-center transition hover:bg-white/[0.03]"
                    >
                      <span className="font-display text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#F3F4F6] group-hover:text-white">
                        {item.code}
                      </span>
                      <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF] group-hover:text-[#D1D5DB]">
                        {item.label}
                      </span>
                    </a>
                  ) : (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() =>
                        selectServiceForBooking(item.serviceTitle ?? "")
                      }
                      className="group flex flex-col items-center justify-center px-4 py-5 text-center transition hover:bg-white/[0.03] cursor-pointer"
                    >
                      <span className="font-display text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#F3F4F6] group-hover:text-white">
                        {item.code}
                      </span>
                      <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF] group-hover:text-[#D1D5DB]">
                        {item.label}
                      </span>
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. SERVICES: White Canvas + 3D Circular Hub + Orbital Arc + Carved Capsule Pills */}
        <section
          id="services"
          className="border-y border-zinc-200 bg-white py-16 sm:py-24 text-[#111317]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Desktop Radial Arc Infographic (lg+) */}
            <div className="hidden lg:block">
              <div className="relative mx-auto h-[608px] w-full max-w-[1060px]">
                {/* Orbital Arc & Connector Lines SVG */}
                <svg
                  viewBox="0 0 500 608"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-[608px] w-[500px]"
                >
                  {/* Main curved orbital arc */}
                  <path
                    d="M 238.5 58 A 265 265 0 0 1 238.5 550"
                    stroke="#CBD5E1"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* Arc start & end cap dots */}
                  <circle cx="238.5" cy="58" r="5" fill="#64748B" />
                  <circle cx="238.5" cy="550" r="5" fill="#64748B" />

                  {/* Connector lines + colored nodes */}
                  {SERVICE_ARC_STYLE.map((node) => {
                    const pathD = node.elbow
                      ? `M ${node.nodeX} ${node.nodeY} L ${node.nodeX} ${node.cardY} L ${node.leftPx} ${node.cardY}`
                      : `M ${node.nodeX} ${node.nodeY} L ${node.leftPx} ${node.cardY}`;
                    return (
                      <g key={node.code}>
                        <path
                          d={pathD}
                          stroke="#CBD5E1"
                          strokeWidth="1.75"
                        />
                        <circle
                          cx={node.nodeX}
                          cy={node.nodeY}
                          r="9"
                          fill={node.accent}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Central Left 3D Circular Hub */}
                <div
                  className="absolute flex h-[276px] w-[276px] items-center justify-center rounded-full bg-gradient-to-br from-[#3C424E] via-[#1B1F27] to-[#0B0D11] p-[8px] shadow-[0_24px_55px_rgba(15,17,22,0.28)]"
                  style={{ left: "2px", top: "166px" }}
                >
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_32%_24%,#2F3540_0%,#1A1D24_58%,#101216_100%)] p-7 text-center shadow-[inset_0_1px_2px_rgba(255,255,255,0.16),inset_0_-10px_24px_rgba(0,0,0,0.65)]">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9CA3AF]">
                      U.CAR.ZT
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-medium uppercase tracking-[0.08em] text-[#F5F6F8]">
                      ПОСЛУГИ СТО
                    </h2>
                    <div className="my-3.5 h-px w-20 bg-white/25" />
                    <p className="text-xs leading-relaxed text-[#B4BAC6]">
                      Оберіть напрямок, щоб одразу передати його у форму запису
                      до майстра.
                    </p>
                  </div>
                </div>

                {/* 6 Staggered Dark Capsule Service Cards with Carved Crescent Pocket & 3D Round Button */}
                {SERVICES.map((service, idx) => {
                  const cfg = SERVICE_ARC_STYLE[idx];
                  if (!cfg) return null;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => selectServiceForBooking(service.title)}
                      style={{
                        left: `${cfg.leftPx}px`,
                        top: `${cfg.cardY - 45}px`,
                      }}
                      className="group absolute flex h-[90px] w-[490px] xl:w-[580px] rounded-full bg-gradient-to-b from-[#2A2F38] to-[#0A0C10] p-[5px] text-left shadow-[0_16px_34px_rgba(15,17,22,0.22)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_40px_rgba(15,17,22,0.3)] cursor-pointer"
                    >
                      <div className="relative flex h-full w-full items-center justify-between gap-4 overflow-hidden rounded-full bg-gradient-to-b from-[#2E343E] via-[#22262E] to-[#191C22] pl-2.5 pr-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
                        {/* Signature Dark Curved Crescent Socket around the left orb */}
                        <svg
                          viewBox="0 0 132 80"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute left-0 top-0 h-full w-[132px]"
                        >
                          <path
                            d="M 0 0 L 128 0 C 92 16 92 64 128 80 L 0 80 Z"
                            fill="#101216"
                          />
                        </svg>

                        <div className="relative z-10 flex items-center gap-6 min-w-0">
                          {/* Glossy 3D Round Medallion Orb */}
                          <div className="flex h-[62px] w-[62px] shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_24%,#3D4350_0%,#171A20_48%,#08090C_100%)] shadow-[0_6px_16px_rgba(0,0,0,0.85),inset_0_1px_2px_rgba(255,255,255,0.22)] ring-1 ring-white/[0.08] transition duration-200 group-hover:scale-105">
                            <span
                              className="font-display text-xl font-semibold tracking-wider"
                              style={{ color: cfg.accent }}
                            >
                              {cfg.code}
                            </span>
                          </div>

                          <div className="min-w-0">
                            <h3
                              className="font-display text-[12.5px] xl:text-[15px] font-semibold uppercase tracking-[0.05em] xl:tracking-[0.06em] leading-snug"
                              style={{ color: cfg.accent }}
                            >
                              {service.title}
                            </h3>
                            <p className="mt-1 text-xs text-[#C4CAD4] leading-snug">
                              {service.highlights[0]}
                            </p>
                          </div>
                        </div>

                        {/* Tactile Round Arrow Button */}
                        <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_25%,#353B46_0%,#15181E_65%,#0B0D11_100%)] text-[#F5F6F8] shadow-[0_4px_12px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.18)] ring-1 ring-white/15 transition duration-200 group-hover:bg-white group-hover:bg-none group-hover:text-[#0E1014] group-hover:ring-white">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile & Tablet Stacked Capsule View (< lg) */}
            <div className="lg:hidden space-y-6">
              <div className="mx-auto flex max-w-md flex-col items-center text-center">
                <div className="flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br from-[#3C424E] via-[#1B1F27] to-[#0B0D11] p-[6px] shadow-[0_18px_40px_rgba(15,17,22,0.22)]">
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_32%_24%,#2F3540_0%,#1A1D24_58%,#101216_100%)] p-5 shadow-[inset_0_1px_2px_rgba(255,255,255,0.16)]">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#9CA3AF]">
                      U.CAR.ZT
                    </p>
                    <h2 className="mt-1.5 font-display text-lg font-medium uppercase tracking-[0.08em] text-[#F5F6F8]">
                      ПОСЛУГИ СТО
                    </h2>
                    <div className="my-2.5 h-px w-14 bg-white/25" />
                    <p className="text-[11px] leading-snug text-[#B4BAC6]">
                      Оберіть послугу для запису
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3.5">
                {SERVICES.map((service, idx) => {
                  const cfg = SERVICE_ARC_STYLE[idx];
                  if (!cfg) return null;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => selectServiceForBooking(service.title)}
                      className="group flex w-full rounded-[38px] bg-gradient-to-b from-[#2A2F38] to-[#0A0C10] p-[4px] text-left shadow-[0_12px_24px_rgba(15,17,22,0.18)] transition hover:-translate-y-0.5 cursor-pointer"
                    >
                      <div className="relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-[34px] bg-gradient-to-b from-[#2E343E] via-[#22262E] to-[#191C22] p-2 pr-3 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
                        <svg
                          viewBox="0 0 100 80"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute left-0 top-0 h-full w-[88px]"
                        >
                          <path
                            d="M 0 0 L 96 0 C 70 16 70 64 96 80 L 0 80 Z"
                            fill="#101216"
                          />
                        </svg>

                        <div className="relative z-10 flex items-center gap-4 min-w-0">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_24%,#3D4350_0%,#171A20_48%,#08090C_100%)] shadow-[0_4px_12px_rgba(0,0,0,0.8),inset_0_1px_1.5px_rgba(255,255,255,0.2)] ring-1 ring-white/[0.08]">
                            <span
                              className="font-display text-base font-semibold tracking-wider"
                              style={{ color: cfg.accent }}
                            >
                              {cfg.code}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <h3
                              className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.05em] leading-snug"
                              style={{ color: cfg.accent }}
                            >
                              {service.title}
                            </h3>
                            <p className="mt-0.5 text-[11px] text-[#C4CAD4] leading-snug">
                              {service.highlights[0]}
                            </p>
                          </div>
                        </div>

                        <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_25%,#353B46_0%,#15181E_65%,#0B0D11_100%)] text-[#F5F6F8] ring-1 ring-white/15 transition group-hover:bg-white group-hover:bg-none group-hover:text-[#0E1014]">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 2.5 INSTAGRAM LIVE WORKSHOP STRIP (@u.car.zt) */}
        <section
          id="instagram"
          className="border-b border-zinc-200 bg-[#F6F7F9] py-14 sm:py-20 text-[#111317]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-zinc-200">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#DC2626]">
                  INSTAGRAM · {SITE_CONFIG.instagramHandle}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-light uppercase tracking-[0.06em] text-[#111317]">
                  РЕАЛЬНІ РОБОТИ В БОКСІ
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
                <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#525866]">
                  Показуємо щоденний процес ремонту в Stories та Reels — від
                  розбору вузлів до видачі справного авто.
                </p>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 border border-[#111317] px-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#111317] transition hover:bg-[#111317] hover:text-white"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>Відкрити Instagram</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {INSTAGRAM_HIGHLIGHTS.map((item) => (
                <a
                  key={item.image}
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-[4/3] overflow-hidden border border-zinc-200 bg-zinc-900 transition hover:-translate-y-0.5 hover:border-[#111317]"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 3. BOOKING & LOCATION: Unified Studio Command Split */}
        <section
          id="booking"
          className="relative overflow-hidden bg-[#0A0B0E] py-16 sm:py-24 text-[#F5F6F8]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#DC2626]">
                  ЗАПИС ТА ЛОКАЦІЯ
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-4xl font-light uppercase tracking-[0.06em] text-[#F5F6F8]">
                  ЗАПИШІТЬСЯ НА ВІЗИТ
                </h2>
              </div>
              <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#9CA3AF]">
                Залиште заявку онлайн або скиньте VIN-код і фото поломки в
                месенджер — узгодимо вартість до початку робіт.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Left (6 cols): Clean Booking Form Card (no duplicate messenger row) */}
              <div className="lg:col-span-6 flex flex-col justify-center border border-white/[0.12] bg-gradient-to-b from-[#14171D] to-[#0E1015] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-white/[0.08]">
                  <div>
                    <h3 className="font-display text-lg font-medium uppercase tracking-[0.08em] text-[#F5F6F8]">
                      ОНЛАЙН-ЗАЯВКА
                    </h3>
                    <p className="mt-1 text-xs text-[#9CA3AF]">
                      Передзвонимо для підтвердження часу
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D1D5DB]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                    З 09:00 · Без передоплати
                  </span>
                </div>

                <BookingForm
                  defaultService={inlineService}
                  source="Форма запису (Variant 3)"
                />
              </div>

              {/* Right (6 cols): Pure Workshop Photo (or Interactive Map when toggled from strip below) */}
              <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[360px] lg:min-h-0 overflow-hidden border border-white/[0.12] bg-[#0E1015] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                {showInteractiveMap ? (
                  <iframe
                    title="Розташування СТО U.CAR.ZT на карті Google Maps"
                    src={SITE_CONFIG.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full min-h-[300px] border-0"
                  />
                ) : (
                  <img
                    src="/images/workshop-bay.jpg"
                    alt="Бокс автосервісу U.CAR.ZT на вул. Танкістів, 1 у Житомирі"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </div>

            {/* Compact Contact & Location Strip Below Form + Photo */}
            <div
              id="location"
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/[0.12] bg-gradient-to-b from-[#14171D] to-[#0E1015] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]"
            >
              {/* 1. Address */}
              <div className="flex items-start gap-3 p-4 sm:p-5">
                <MapPin className="h-4 w-4 shrink-0 text-[#DC2626] mt-0.5" />
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
                    Адреса СТО
                  </div>
                  <div className="mt-1 text-xs sm:text-[13px] font-medium text-[#F5F6F8]">
                    {SITE_CONFIG.address}
                  </div>
                </div>
              </div>

              {/* 2. Phone */}
              <div className="flex items-start gap-3 p-4 sm:p-5">
                <PhoneCall className="h-4 w-4 shrink-0 text-[#DC2626] mt-0.5" />
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
                    Телефон майстра
                  </div>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="mt-1 block font-display text-base font-medium tracking-wider text-[#F5F6F8] transition hover:text-white hover:underline underline-offset-4"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* 3. Messengers */}
              <div className="flex flex-col justify-center gap-2 p-4 sm:p-5 sm:border-t lg:border-t-0 border-white/[0.08]">
                <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
                  Месенджери · VIN або фото
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={SITE_CONFIG.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 border border-white/15 bg-white/[0.03] px-3 text-[11px] font-medium text-[#E5E7EB] transition hover:border-[#29B6F6] hover:text-white"
                  >
                    <TelegramIcon className="h-3.5 w-3.5 text-[#29B6F6]" />
                    <span>Telegram</span>
                  </a>
                  <a
                    href={SITE_CONFIG.viberUrl}
                    className="inline-flex h-9 items-center gap-1.5 border border-white/15 bg-white/[0.03] px-3 text-[11px] font-medium text-[#E5E7EB] transition hover:border-[#8B7CF6] hover:text-white"
                  >
                    <ViberIcon className="h-3.5 w-3.5 text-[#8B7CF6]" />
                    <span>Viber</span>
                  </a>
                </div>
              </div>

              {/* 4. Route & Map Toggle */}
              <div className="flex flex-col justify-center gap-2 p-4 sm:p-5 sm:border-t lg:border-t-0 border-white/[0.08]">
                <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
                  Маршрут до боксу
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 border border-white/40 bg-white/[0.04] px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5F6F8] transition hover:bg-[#F5F6F8] hover:text-[#07080A]"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowInteractiveMap((prev) => !prev)}
                    className="inline-flex h-9 items-center justify-center gap-1.5 border border-white/15 bg-white/[0.03] px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D1D5DB] transition hover:border-white/55 hover:text-white cursor-pointer"
                  >
                    <span>{showInteractiveMap ? "Фото" : "Карта"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* MINIMALIST FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#050608] py-7 text-[#9CA3AF]">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <UcarLogo size={30} />

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <span>{SITE_CONFIG.address}</span>
            <a
              href={SITE_CONFIG.phoneHref}
              className="font-semibold text-[#F5F6F8] hover:underline underline-offset-4"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 border border-white/15 bg-white/[0.03] px-3.5 text-[11px] font-medium text-[#E5E7EB] transition hover:border-white/55 hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5 text-[#E5E7EB]" />
              <span>Ми в інстаграмі</span>
            </a>
            <span className="text-[11px] text-[#6B7280]">
              © 2020–2026 СТО U.CAR.ZT
            </span>
          </div>
        </div>
      </footer>

      {/* QUICK BOOKING MODAL */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <div
            className="relative w-full max-w-lg border border-white/20 bg-[#0E1015] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Закрити форму"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#9CA3AF] transition hover:border-white/60 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-6 pr-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DC2626]">
                СТО U.CAR.ZT · ЖИТОМИР
              </p>
              <h3
                id="booking-modal-title"
                className="mt-2 font-display text-2xl font-light uppercase tracking-[0.06em] text-[#F5F6F8]"
              >
                ЗАПИС НА СЕРВІС
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#9CA3AF]">
                Залиште контакти або напишіть нам у месенджер — узгодимо
                деталі та час заїзду на вул. Танкістів, 1.
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={SITE_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-2 border border-white/15 bg-white/[0.03] px-3.5 text-[11px] font-medium text-[#E5E7EB] transition hover:border-[#29B6F6] hover:text-white"
                >
                  <TelegramIcon className="h-3.5 w-3.5 text-[#29B6F6]" />
                  <span>Telegram</span>
                </a>
                <a
                  href={SITE_CONFIG.viberUrl}
                  className="inline-flex h-9 items-center gap-2 border border-white/15 bg-white/[0.03] px-3.5 text-[11px] font-medium text-[#E5E7EB] transition hover:border-[#8B7CF6] hover:text-white"
                >
                  <ViberIcon className="h-3.5 w-3.5 text-[#8B7CF6]" />
                  <span>Viber</span>
                </a>
              </div>
            </div>

            <BookingForm
              defaultService={selectedService}
              source={
                selectedService
                  ? `Послуга (Variant 3 Modal): ${selectedService}`
                  : "Модальне вікно (Variant 3)"
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}
