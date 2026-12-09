"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Camera,
  Check,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Navigation,
  PhoneCall,
  ShieldCheck,
  Star,
  Wrench,
  X,
} from "lucide-react";
import {
  REVIEWS,
  SERVICES,
  SITE_CONFIG,
  TRUST_PILLARS,
  WORKFLOW_STEPS,
} from "@/lib/site-data";
import { BookingForm } from "./BookingForm";
import { Header } from "./Header";
import { UcarLogo } from "./UcarLogo";

export function LandingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  function openBookingModal(serviceTitle = "") {
    setSelectedService(serviceTitle);
    setModalOpen(true);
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
    <div className="min-h-screen bg-[#07090b] text-[#f4f7f5]">
      <Header onOpenModal={openBookingModal} />

      <main>
        {/* 1. HERO SECTION (Dark Motix aesthetic + Inline Booking Card from Reference 1) */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0">
            <img
              src="/images/hero-mechanic.jpg"
              alt="Механік СТО U.CAR.ZT оглядає автомобіль на підйомнику"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#07090b] via-[#07090b]/88 to-[#07090b]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07090b] via-transparent to-[#07090b]/40" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: Value Proposition + CTAs + Google Rating */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2.5 rounded-xl sm:rounded-full border border-[#7CFC00]/35 bg-[#7CFC00]/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] text-[#7CFC00]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#7CFC00] animate-live-dot" />
                  <span>BMW Service Expertise · Усі марки авто · Житомир</span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.06] tracking-tight text-white">
                  Чесний ремонт авто у Житомирі{" "}
                  <span className="text-[#7CFC00]">з фотозвітом у месенджер</span>
                </h1>

                <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
                  Обслуговуємо всі марки автомобілів із профільною експертизою BMW.
                  Погоджуємо кошторис і терміни до початку робіт, тримаємо в курсі на
                  кожному етапі — від діагностики до видачі авто.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#7CFC00] px-6 py-3.5 text-sm sm:text-base font-extrabold text-[#07090b] shadow-[0_8px_30px_rgba(124,252,0,0.24)] transition hover:bg-[#8cff1a] active:scale-[0.98]"
                  >
                    <PhoneCall className="h-4 w-4" />
                    Подзвонити: {SITE_CONFIG.phoneShort}
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3.5 text-sm sm:text-base font-bold text-white backdrop-blur-sm transition hover:border-[#7CFC00]/60 hover:bg-white/10"
                  >
                    Обрати послугу
                    <ArrowRight className="h-4 w-4 text-[#7CFC00]" />
                  </a>
                </div>

                {/* Trust Strip (Motix-inspired Google Rating bar) */}
                <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6">
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 rounded-xl border border-white/15 bg-[#0d1114]/90 px-4 py-2.5 backdrop-blur-sm transition hover:border-[#7CFC00]/50"
                  >
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <div className="text-left leading-tight">
                      <div className="text-sm font-extrabold text-white">
                        {SITE_CONFIG.rating} з 5{" "}
                        <span className="font-normal text-zinc-400">на Google Maps</span>
                      </div>
                      <div className="text-[11px] text-zinc-400 group-hover:text-[#7CFC00] transition">
                        {SITE_CONFIG.reviewsCount} відгуків · {SITE_CONFIG.fiveStarCount} оцінок 5★ ↗
                      </div>
                    </div>
                  </a>

                  <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
                    <ShieldCheck className="h-5 w-5 text-[#7CFC00] shrink-0" />
                    <span>
                      Станція <strong className="text-white">TEXA 710R</strong> · Без черг за записом
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Quick Lead Capture Card (Reference 1 structure in Dark Carbon + Acid Lime) */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#7CFC00]/35 bg-[#0c1013]/94 p-5 sm:p-6 shadow-[0_24px_64px_rgba(0,0,0,0.75)] backdrop-blur-md">
                  <div className="mb-4 flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
                    <div>
                      <h2 className="font-display text-xl font-bold text-white">
                        Запис на СТО або прорахунок
                      </h2>
                      <p className="mt-0.5 text-xs text-zinc-400">
                        Залиште контакти — майстер уточнить задачу й зорієнтує по вартості
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md bg-[#7CFC00]/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#7CFC00]">
                      Швидко
                    </span>
                  </div>

                  <BookingForm compact source="Hero-форма" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. SERVICES GRID (6 Cards with "Дізнатися вартість" — no invented pricing) */}
        <section id="services" className="py-16 sm:py-20 bg-[#0b0e11] border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7CFC00]">
                  Напрямки роботи
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Послуги автосервісу U.CAR.ZT
                </h2>
              </div>
              <p className="max-w-md text-sm sm:text-base text-zinc-400">
                Працюємо за прозорим кошторисом. Натисніть «Дізнатися вартість» на
                потрібній послузі, щоб отримати точний розрахунок під ваше авто.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#11161b] transition duration-200 hover:-translate-y-0.5 hover:border-[#7CFC00]/45"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-black">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#11161b] via-[#11161b]/20 to-transparent" />
                    <span className="absolute top-3.5 left-3.5 rounded-md border border-[#7CFC00]/40 bg-[#07090b]/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#7CFC00] backdrop-blur-sm">
                      {service.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-display text-xl font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs sm:text-sm text-zinc-300">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="h-4 w-4 shrink-0 text-[#7CFC00] mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-1">
                      <button
                        type="button"
                        onClick={() => openBookingModal(service.title)}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#7CFC00]/50 bg-[#7CFC00]/10 px-4 py-3 text-sm font-bold text-[#7CFC00] transition hover:bg-[#7CFC00] hover:text-[#07090b] cursor-pointer"
                      >
                        Дізнатися вартість
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. WHY U.CAR.ZT / CRAFT YOU CAN SEE (Reference 1 split showcase) */}
        <section id="about" className="py-16 sm:py-20 bg-[#07090b] border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e1215]">
                  <img
                    src="/images/workshop-bay.jpg"
                    alt="Чистий бокс СТО U.CAR.ZT з підйомниками у Житомирі"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07090b]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#07090b]/85 px-4 py-3 backdrop-blur-md">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#7CFC00]">
                        BMW Service Maintenance &amp; Repair
                      </p>
                      <p className="text-xs text-zinc-300 mt-0.5">
                        {SITE_CONFIG.address} · Підйомники та професійний інструмент
                      </p>
                    </div>
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-[#7CFC00] hover:text-[#07090b] transition"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      {SITE_CONFIG.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7CFC00]">
                    Підхід до роботи
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                    Майстерність, яку видно на кожному етапі
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-400">
                    Водії Житомира повертаються до майстра Юрія в U.CAR.ZT завдяки
                    порядку в боксі, зрозумілому поясненню кожної несправності та повній
                    прозорості ремонту без зайвих слів.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {TRUST_PILLARS.map((pillar) => (
                    <div
                      key={pillar.number}
                      className="rounded-xl border border-white/10 bg-[#0e1215] p-4 sm:p-5 transition hover:border-[#7CFC00]/35"
                    >
                      <span className="font-display text-xs font-extrabold tracking-widest text-[#7CFC00]">
                        {pillar.number}
                      </span>
                      <h3 className="mt-1.5 font-display text-base font-bold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-zinc-400">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 3-STEP WORKFLOW (Reference 1 horizontal process bar) */}
        <section id="process" className="py-14 sm:py-16 bg-[#0e1215] border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7CFC00]">
                Зручний сервіс без черг
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Як проходить обслуговування в U.CAR.ZT
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
              {WORKFLOW_STEPS.map((item, idx) => {
                const Icon =
                  idx === 0 ? ClipboardCheck : idx === 1 ? Wrench : Camera;
                return (
                  <div
                    key={item.step}
                    className="relative rounded-2xl border border-white/10 bg-[#07090b] p-6 flex flex-col items-start"
                  >
                    <div className="flex w-full items-center justify-between mb-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#7CFC00]/35 bg-[#7CFC00]/10 text-[#7CFC00]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-display text-3xl font-extrabold text-white/15">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. REAL GOOGLE MAPS REVIEWS (Motix-inspired social proof) */}
        <section id="reviews" className="py-16 sm:py-20 bg-[#07090b] border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7CFC00]">
                  Реальна репутація у Житомирі
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Відгуки клієнтів з Google Maps
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-[#0e1215] px-5 py-3.5">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="text-sm">
                  <strong className="text-white">{SITE_CONFIG.rating} / 5</strong>{" "}
                  <span className="text-zinc-400">
                    ({SITE_CONFIG.fiveStarCount} оцінок 5★ з {SITE_CONFIG.reviewsCount})
                  </span>
                </div>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#7CFC00] hover:underline"
                >
                  Читати на карті
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {REVIEWS.map((review) => (
                <article
                  key={review.author}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0e1215] p-6 transition hover:border-[#7CFC00]/30"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                        Google Maps
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-zinc-200">
                      «{review.text}»
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-3.5">
                    <div className="font-display text-sm font-bold text-white">
                      {review.author}
                    </div>
                    <div className="text-xs text-[#7CFC00] mt-0.5">
                      {review.carOrContext}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. HIGH-CONTRAST CTA STRIP (Reference 1 "READY WHEN YOU ARE" in acid lime) */}
        <section className="bg-[#7CFC00] text-[#07090b] py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight uppercase">
                Потрібна діагностика, ТО чи заправка кондиціонера?
              </h2>
              <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#07090b]/85">
                Запишіться онлайн або зателефонуйте — підберемо зручний час візиту на Крошні.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="rounded-lg bg-[#07090b] px-6 py-3.5 text-sm sm:text-base font-extrabold text-[#7CFC00] transition hover:bg-zinc-900 active:scale-[0.98] cursor-pointer"
              >
                Залишити заявку
              </button>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-[#07090b] px-5 py-3 text-sm sm:text-base font-extrabold text-[#07090b] transition hover:bg-[#07090b]/10"
              >
                <PhoneCall className="h-4 w-4" />
                {SITE_CONFIG.phoneShort}
              </a>
            </div>
          </div>
        </section>

        {/* 7. CONTACTS & GOOGLE MAP */}
        <section id="contacts" className="py-16 sm:py-20 bg-[#0b0e11]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11161b] p-6 sm:p-8">
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7CFC00]">
                      Як нас знайти
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
                      Контакти СТО U.CAR.ZT
                    </h2>
                  </div>

                  <div className="space-y-4 text-sm sm:text-base">
                    <div className="flex items-start gap-3.5">
                      <MapPin className="h-5 w-5 shrink-0 text-[#7CFC00] mt-0.5" />
                      <div>
                        <div className="font-bold text-white">{SITE_CONFIG.address}</div>
                        <div className="text-xs sm:text-sm text-zinc-400">
                          {SITE_CONFIG.district}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Clock className="h-5 w-5 shrink-0 text-[#7CFC00] mt-0.5" />
                      <div>
                        <div className="font-bold text-white">{SITE_CONFIG.hours}</div>
                        <div className="text-xs sm:text-sm text-zinc-400">
                          Прийом автомобілів за погодженим часом
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <PhoneCall className="h-5 w-5 shrink-0 text-[#7CFC00] mt-0.5" />
                      <div>
                        <a
                          href={SITE_CONFIG.phoneHref}
                          className="font-display text-lg font-extrabold text-white hover:text-[#7CFC00] transition"
                        >
                          {SITE_CONFIG.phoneDisplay}
                        </a>
                        <div className="text-xs sm:text-sm text-zinc-400">
                          Дзвінки та консультація майстра
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Instagram className="h-5 w-5 shrink-0 text-[#7CFC00] mt-0.5" />
                      <div>
                        <a
                          href={SITE_CONFIG.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-white hover:text-[#7CFC00] transition"
                        >
                          Instagram {SITE_CONFIG.instagramHandle}
                        </a>
                        <div className="text-xs sm:text-sm text-zinc-400">
                          Фото робіт, кейси та зв’язок у Direct
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 pt-6 border-t border-white/10">
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#7CFC00] px-4 py-3 text-sm font-extrabold text-[#07090b] transition hover:bg-[#8cff1a]"
                  >
                    <Navigation className="h-4 w-4" />
                    Прокласти маршрут
                  </a>
                  <button
                    type="button"
                    onClick={() => openBookingModal()}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-3 text-sm font-bold text-white transition hover:border-[#7CFC00]/60 hover:text-[#7CFC00] cursor-pointer"
                  >
                    Записатися онлайн
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-white/10 bg-[#11161b] min-h-[340px] lg:min-h-[440px]">
                <iframe
                  title="Карта проїзду до СТО U.CAR.ZT у Житомирі"
                  src={SITE_CONFIG.googleMapsEmbedUrl}
                  className="h-full w-full min-h-[340px] lg:min-h-[440px] border-0 grayscale-[20%] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#07090b] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <UcarLogo size={42} subtitle="REPAIR & SERVICE · ESTD 2020 · ЖИТОМИР" />

          <nav className="flex flex-wrap items-center gap-5 text-sm text-zinc-400">
            <a href="#services" className="hover:text-[#7CFC00] transition">
              Послуги
            </a>
            <a href="#about" className="hover:text-[#7CFC00] transition">
              Чому ми
            </a>
            <a href="#process" className="hover:text-[#7CFC00] transition">
              Як працюємо
            </a>
            <a href="#reviews" className="hover:text-[#7CFC00] transition">
              Відгуки
            </a>
            <a href="#contacts" className="hover:text-[#7CFC00] transition">
              Контакти
            </a>
          </nav>

          <p className="text-xs text-zinc-500">
            © 2020–2026 СТО U.CAR.ZT · {SITE_CONFIG.address}
          </p>
        </div>
      </footer>

      {/* BOOKING MODAL */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-[#7CFC00]/40 bg-[#0c1013] p-6 sm:p-7 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Закрити форму"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 transition hover:border-white/25 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-5 pr-8">
              <span className="inline-block rounded bg-[#7CFC00]/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#7CFC00]">
                СТО U.CAR.ZT · Житомир
              </span>
              <h3
                id="booking-modal-title"
                className="mt-2 font-display text-2xl font-extrabold text-white"
              >
                Дізнатися вартість та записатися
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                Залиште контактні дані — майстер зорієнтує по вартості та підбере
                зручний час на вул. Танкістів, 1.
              </p>
            </div>

            <BookingForm
              defaultService={selectedService}
              source={selectedService ? `Послуга: ${selectedService}` : "Модальне вікно"}
            />
          </div>
        </div>
      )}
    </div>
  );
}
