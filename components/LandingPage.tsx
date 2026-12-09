"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  Car,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Navigation,
  PhoneCall,
  Star,
  Wrench,
  X,
} from "lucide-react";
import { REVIEWS, SERVICES, SITE_CONFIG } from "@/lib/site-data";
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

  const topThreeServices = SERVICES.slice(0, 3);
  const moreThreeServices = SERVICES.slice(3, 6);

  return (
    <div className="min-h-screen bg-[#EAE3CB] text-[#1F2617]">
      <Header onOpenModal={openBookingModal} />

      <main>
        {/* 1. HERO: Diagonal Forest Olive Wedge + Warm Cream Form Card + Workshop Mechanic */}
        <section className="relative overflow-hidden bg-[#3B4D24]">
          {/* Right Workshop Photo */}
          <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[60%] h-64 sm:h-80 lg:h-auto">
            <img
              src="/images/hero-mechanic.jpg"
              alt="Механік СТО U.CAR.ZT оглядає автомобіль на підйомнику"
              className="h-full w-full object-cover object-center brightness-110 contrast-[1.03] sepia-[8%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3B4D24] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#3B4D24]/70 lg:via-transparent lg:to-transparent" />
          </div>

          {/* Left Olive Diagonal Panel */}
          <div className="relative z-10 lg:w-[56%] bg-[#3B4D24] hero-olive-wedge">
            <div className="mx-auto max-w-2xl lg:ml-auto lg:mr-14 px-4 sm:px-6 lg:pl-8 lg:pr-16 py-10 sm:py-14 lg:py-16">
              <div className="inline-flex items-center gap-2 rounded bg-[#2A3819]/75 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E2B75B]">
                <span>Житомир · Крошня</span>
                <span>•</span>
                <span>BMW &amp; Усі марки</span>
              </div>

              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold uppercase leading-[1.02] tracking-tight text-[#F4EFE0]">
                ЧЕСНИЙ РЕМОНТ,
                <br />
                ПРОЗОРА <span className="text-[#E2B75B]">ВАРТІСТЬ</span>
              </h1>

              <p className="mt-3 max-w-md text-sm sm:text-base leading-relaxed text-[#E3DEC9]">
                Надійне СТО у Житомирі (вул. Танкістів, 1). Узгоджуємо кошторис і
                терміни до старту робіт, надсилаємо фото- та відеозвіт у месенджер.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openBookingModal()}
                  className="rounded-md bg-[#EAE3CB] px-5 py-2.5 text-sm font-bold text-[#2A3819] shadow-sm transition hover:bg-[#F4EFE0] cursor-pointer"
                >
                  Записатися
                </button>
                <a
                  href="#services"
                  className="rounded-md border border-[#EAE3CB]/75 px-5 py-2.5 text-sm font-bold text-[#F4EFE0] transition hover:bg-[#F4EFE0]/10"
                >
                  Дізнатися більше
                </a>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E2B75B] hover:underline ml-1"
                >
                  <Star className="h-3.5 w-3.5 fill-[#E2B75B] text-[#E2B75B]" />
                  <span>4.6 ★ (30 відгуків)</span>
                </a>
              </div>

              {/* Warm Cream Quick Booking Box (Tidewater Lark signature card) */}
              <div className="mt-6 max-w-md rounded-lg border border-[#2A3819]/20 bg-[#F4EFE0] p-4 shadow-xl">
                <BookingForm compact source="Hero-форма (Craft)" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. SERVICES STRIP: 3 Signature Dark Photo Cards + 3 More Services */}
        <section id="services" className="py-10 sm:py-14 bg-[#EAE3CB]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {topThreeServices.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => openBookingModal(service.title)}
                  className="group relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#1F2617] text-left shadow-md transition hover:-translate-y-0.5 cursor-pointer"
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-[#E2B75B]">
                        {service.badge}
                      </span>
                      <h2 className="font-display text-xl lg:text-[1.65rem] font-bold uppercase leading-none tracking-wide text-[#F4EFE0] mt-1">
                        {service.shortTitle}
                      </h2>
                    </div>
                    <span className="shrink-0 rounded bg-[#EAE3CB] px-2.5 py-1 text-[11px] font-bold text-[#2A3819] opacity-95 group-hover:bg-[#E2B75B] transition">
                      Вартість →
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Second row of 3 services in matching warm craft cards */}
            <div className="mt-4 sm:mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {moreThreeServices.map((service) => (
                <article
                  key={service.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#2A3819]/15 bg-[#F4EFE0] shadow-sm transition hover:border-[#3B4D24]/45"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#1F2617]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <h3 className="absolute bottom-3 left-4 font-display text-xl font-bold uppercase tracking-wide text-[#F4EFE0]">
                      {service.shortTitle}
                    </h3>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <p className="text-xs sm:text-sm leading-relaxed text-[#4C5540]">
                      {service.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => openBookingModal(service.title)}
                      className="mt-3.5 inline-flex items-center justify-between w-full rounded border border-[#3B4D24]/30 bg-[#EAE3CB] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#2A3819] transition hover:bg-[#3B4D24] hover:text-[#F4EFE0] cursor-pointer"
                    >
                      <span>Дізнатися вартість</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. CRAFT YOU CAN SEE: Diagonal Workshop Photo + Warm Cream Narrative */}
        <section id="about" className="relative overflow-hidden bg-[#EAE3CB] border-y border-[#2A3819]/15">
          <div className="mx-auto max-w-6xl">
            <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px]">
                <img
                  src="/images/workshop-bay.jpg"
                  alt="Чистий бокс СТО U.CAR.ZT з підйомниками у Житомирі"
                  className="h-full w-full object-cover brightness-105 sepia-[6%]"
                />
              </div>

              <div className="lg:col-span-5 lg:-ml-16 relative z-10 bg-[#EAE3CB] craft-cream-wedge flex items-center">
                <div className="px-6 sm:px-10 lg:pl-20 lg:pr-8 py-10 sm:py-14">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4C622E]">
                    СТО U.CAR.ZT · Майстер Юрій
                  </span>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase leading-tight text-[#2A3819]">
                    МАЙСТЕРНІСТЬ, ЯКУ ВИДНО
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4C5540]">
                    Охайний бокс на вул. Танкістів, 1, профільна експертиза по BMW
                    (ланцюги ГРМ N20, АКПП ZF 8HP) та обслуговування всіх марок авто.
                    Надсилаємо фото й відео ходу робіт прямо в месенджер.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-[#2A3819]">
                    <span className="rounded bg-[#F4EFE0] border border-[#2A3819]/15 px-3 py-1.5">
                      Фотозвіт ремонту
                    </span>
                    <span className="rounded bg-[#F4EFE0] border border-[#2A3819]/15 px-3 py-1.5">
                      Станція TEXA 710R
                    </span>
                    <span className="rounded bg-[#F4EFE0] border border-[#2A3819]/15 px-3 py-1.5">
                      «Щасливої дороги!»
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 3-STEP HORIZONTAL PROCESS (Reference signature row) */}
        <section className="py-12 sm:py-14 bg-[#EAE3CB]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center">
              <div className="flex-1 flex flex-col items-center">
                <CalendarCheck className="h-11 w-11 stroke-[1.6] text-[#3B4D24]" />
                <h3 className="mt-3 font-display text-lg font-bold uppercase tracking-wide text-[#2A3819]">
                  ЗАЛИШТЕ ЗАЯВКУ
                </h3>
                <p className="mt-1 text-xs text-[#4C5540] max-w-[210px]">
                  Онлайн на сайті або за номером +38 (098) 488-90-00
                </p>
              </div>

              <ArrowRight className="hidden md:block h-6 w-6 text-[#4C622E] shrink-0" />

              <div className="flex-1 flex flex-col items-center">
                <Car className="h-11 w-11 stroke-[1.6] text-[#3B4D24]" />
                <h3 className="mt-3 font-display text-lg font-bold uppercase tracking-wide text-[#2A3819]">
                  ПРИГОНЯЙТЕ АВТО
                </h3>
                <p className="mt-1 text-xs text-[#4C5540] max-w-[210px]">
                  вул. Танкістів, 1 (Крошня) — без черг у погоджений час
                </p>
              </div>

              <ArrowRight className="hidden md:block h-6 w-6 text-[#4C622E] shrink-0" />

              <div className="flex-1 flex flex-col items-center">
                <Wrench className="h-11 w-11 stroke-[1.6] text-[#3B4D24]" />
                <h3 className="mt-3 font-display text-lg font-bold uppercase tracking-wide text-[#2A3819]">
                  ОТРИМАЙТЕ РЕЗУЛЬТАТ
                </h3>
                <p className="mt-1 text-xs text-[#4C5540] max-w-[210px]">
                  Прозорий кошторис, фотозвіт і видача у визначений термін
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. GOOGLE MAPS REVIEWS (Compact Cream Cards) */}
        <section id="reviews" className="py-12 sm:py-14 bg-[#E2DAC0] border-t border-[#2A3819]/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4C622E]">
                  Реальні відгуки · Google Maps
                </p>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold uppercase text-[#2A3819]">
                  ДОВІРА ВОДІЇВ ЖИТОМИРА — {SITE_CONFIG.rating} ★
                </h2>
              </div>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#3B4D24] hover:underline"
              >
                Усі {SITE_CONFIG.reviewsCount} відгуків на карті
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {REVIEWS.slice(0, 3).map((review) => (
                <article
                  key={review.author}
                  className="flex flex-col justify-between rounded-lg border border-[#2A3819]/15 bg-[#F4EFE0] p-5 shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-0.5 mb-2.5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#D69D2C] text-[#D69D2C]"
                        />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-[#2A3819]">
                      «{review.text}»
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#2A3819]/10">
                    <div className="font-bold text-sm text-[#1F2617]">
                      {review.author}
                    </div>
                    <div className="text-xs font-semibold text-[#4C622E]">
                      {review.carOrContext}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. READY WHEN YOU ARE CTA STRIP (Solid Olive Band) */}
        <section className="bg-[#3B4D24] py-8 sm:py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-[#F4EFE0]">
                ГОТОВІ ОБСЛУЖИТИ ВАШЕ АВТО
              </h2>
              <p className="mt-1 text-sm text-[#D8D3BD]">
                Запишіться на діагностику, планове ТО або заправку кондиціонера в Житомирі.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="rounded-md bg-[#EAE3CB] px-6 py-3 text-sm font-bold text-[#2A3819] shadow-sm transition hover:bg-[#F4EFE0] cursor-pointer"
              >
                Записатися зараз
              </button>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-md border border-[#EAE3CB]/60 px-5 py-3 text-sm font-bold text-[#F4EFE0] transition hover:bg-white/10"
              >
                <PhoneCall className="h-4 w-4 text-[#E2B75B]" />
                {SITE_CONFIG.phoneShort}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 7. DARK OLIVE FOOTER WITH SHOP THUMBNAILS & CONTACTS (Reference Layout + Map Link) */}
      <footer id="contacts" className="bg-[#2A3819] text-[#EAE3CB] py-10 sm:py-12 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <UcarLogo
                size={44}
                variant="dark-bg"
                subtitle="REPAIR & SERVICE · ESTD 2020"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#D8D3BD]">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-[#E2B75B] shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.address} (Крошня)</span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="h-4 w-4 text-[#E2B75B] shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.hours}</span>
                </div>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-2 font-bold text-[#F4EFE0] hover:text-[#E2B75B]"
                >
                  <PhoneCall className="h-4 w-4 text-[#E2B75B] shrink-0" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#E2B75B]"
                >
                  <Instagram className="h-4 w-4 text-[#E2B75B] shrink-0" />
                  <span>Instagram {SITE_CONFIG.instagramHandle}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-semibold text-[#C8C2AA]">
                <a href="#" className="hover:text-[#F4EFE0]">
                  Головна
                </a>
                <a href="#services" className="hover:text-[#F4EFE0]">
                  Послуги
                </a>
                <a href="#about" className="hover:text-[#F4EFE0]">
                  Чому ми
                </a>
                <a href="#reviews" className="hover:text-[#F4EFE0]">
                  Відгуки
                </a>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#E2B75B] hover:underline"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Прокласти маршрут у Google Maps
                </a>
              </div>
            </div>

            {/* 3 Footer Detail Thumbnails matching the reference */}
            <div className="lg:col-span-6 grid grid-cols-3 gap-3">
              <div className="aspect-[4/3] overflow-hidden rounded border border-white/15 bg-[#1F2617]">
                <img
                  src="/images/service-engine.jpg"
                  alt="Ремонт двигуна в СТО U.CAR.ZT"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded border border-white/15 bg-[#1F2617]">
                <img
                  src="/images/service-suspension.jpg"
                  alt="Обслуговування гальмівної системи"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded border border-white/15 bg-[#1F2617]">
                <img
                  src="/images/service-maintenance.jpg"
                  alt="Планове ТО та заміна оливи"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-5 text-center sm:text-left text-[11px] text-[#ABA58D]">
            © 2020–2026 СТО U.CAR.ZT · {SITE_CONFIG.address}
          </div>
        </div>
      </footer>

      {/* BOOKING MODAL */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A2210]/80 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <div
            className="relative w-full max-w-lg rounded-lg border-2 border-[#3B4D24] bg-[#F4EFE0] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Закрити форму"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded border border-[#2A3819]/20 bg-[#EAE3CB] text-[#2A3819] hover:bg-[#3B4D24] hover:text-[#F4EFE0] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 pr-8">
              <span className="inline-block rounded bg-[#3B4D24] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#E2B75B]">
                СТО U.CAR.ZT · Житомир
              </span>
              <h3
                id="booking-modal-title"
                className="mt-2 font-display text-2xl font-bold uppercase text-[#2A3819]"
              >
                Дізнатися вартість та записатися
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#4C5540]">
                Залиште ваші контакти — майстер зорієнтує по ціні та підбере зручний час.
              </p>
            </div>

            <BookingForm
              defaultService={selectedService}
              source={selectedService ? `Послуга (Craft): ${selectedService}` : "Модальне вікно (Craft)"}
            />
          </div>
        </div>
      )}
    </div>
  );
}
