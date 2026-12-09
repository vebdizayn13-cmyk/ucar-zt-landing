"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2, PhoneCall } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/lib/site-data";

interface BookingFormProps {
  defaultService?: string;
  source?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export function BookingForm({
  defaultService = "",
  source = "Форма запису (Variant 3)",
  compact = false,
  onSuccess,
}: BookingFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [car, setCar] = useState("");
  const [service, setService] = useState(defaultService);
  const [comment, setComment] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [successText, setSuccessText] = useState("");

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
      setStatus("idle");
      setErrorMessage("");
      setFieldError(null);
    }
  }, [defaultService]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setFieldError(null);

    if (name.trim().length < 2) {
      setFieldError("name");
      setErrorMessage("Вкажіть ваше ім’я (мінімум 2 символи).");
      return;
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9) {
      setFieldError("phone");
      setErrorMessage("Вкажіть коректний номер телефону, напр. 098 488 90 00.");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          car: car.trim(),
          service: service || "Консультація / інше",
          comment: comment.trim(),
          source,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        field?: string;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        if (data.field) setFieldError(data.field);
        setErrorMessage(
          data.error ??
            "Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте."
        );
        return;
      }

      setStatus("success");
      setSuccessText(
        data.message ??
          "Заявку прийнято! Майстер зв’яжеться з вами найближчим часом."
      );
      setName("");
      setPhone("");
      setCar("");
      setComment("");
      if (onSuccess) onSuccess();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Помилка з’єднання. Зателефонуйте нам: +38 (098) 488-90-00."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="border border-white/20 bg-[#0B0D11] p-6 text-[#F5F6F8]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-white mt-0.5" />
          <div>
            <h4 className="font-display text-base font-medium uppercase tracking-[0.14em] text-white">
              Заявку надіслано
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
              {successText}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 bg-[#F5F6F8] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#07080A] transition hover:bg-white"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                {SITE_CONFIG.phoneShort}
              </a>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="border border-white/30 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F6F8] transition hover:border-white cursor-pointer"
              >
                Нова заявка
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    "h-11 w-full border bg-[#090B0E] px-3.5 text-sm text-[#F5F6F8] placeholder:text-[#7E8594] outline-none transition";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`name-${source}`}
            className="block mb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A8B0BC]"
          >
            Ваше ім’я *
          </label>
          <input
            id={`name-${source}`}
            type="text"
            autoComplete="name"
            placeholder="Напр., Олександр"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldError === "name") {
                setFieldError(null);
                setErrorMessage("");
              }
            }}
            className={`${inputBase} ${
              fieldError === "name"
                ? "border-red-500 focus:border-red-400"
                : "border-white/15 focus:border-white/65"
            }`}
          />
          {fieldError === "name" && errorMessage && (
            <p className="mt-1.5 text-xs text-red-400">{errorMessage}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`phone-${source}`}
            className="block mb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A8B0BC]"
          >
            Телефон *
          </label>
          <input
            id={`phone-${source}`}
            type="tel"
            autoComplete="tel"
            placeholder="098 488 90 00"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (fieldError === "phone") {
                setFieldError(null);
                setErrorMessage("");
              }
            }}
            className={`${inputBase} ${
              fieldError === "phone"
                ? "border-red-500 focus:border-red-400"
                : "border-white/15 focus:border-white/65"
            }`}
          />
          {fieldError === "phone" && errorMessage && (
            <p className="mt-1.5 text-xs text-red-400">{errorMessage}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`car-${source}`}
            className="block mb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A8B0BC]"
          >
            Автомобіль
          </label>
          <input
            id={`car-${source}`}
            type="text"
            placeholder="Напр., BMW F30"
            value={car}
            onChange={(e) => setCar(e.target.value)}
            className={`${inputBase} border-white/15 focus:border-white/65`}
          />
        </div>

        <div>
          <label
            htmlFor={`service-${source}`}
            className="block mb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A8B0BC]"
          >
            Послуга
          </label>
          <div className="relative">
            <div
              aria-hidden="true"
              className="flex h-11 w-full items-center justify-between gap-2 border border-white/15 bg-[#090B0E] px-3.5 text-sm transition peer-focus:border-white/65"
            >
              <span
                className={`truncate ${
                  service ? "text-[#F5F6F8]" : "text-[#7E8594]"
                }`}
              >
                {service || "Оберіть послугу"}
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#9CA3AF]" />
            </div>
            <select
              id={`service-${source}`}
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0 bg-[#090B0E] text-[#F5F6F8]"
            >
              <option value="">Оберіть послугу</option>
              {SERVICES.map((item) => (
                <option key={item.id} value={item.title}>
                  {item.title}
                </option>
              ))}
              <option value="Інше питання / діагностика">
                Інше питання / діагностика
              </option>
            </select>
          </div>
        </div>
      </div>

      {!compact && (
        <div>
          <label
            htmlFor={`comment-${source}`}
            className="block mb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A8B0BC]"
          >
            Коментар або бажаний час
          </label>
          <textarea
            id={`comment-${source}`}
            rows={2}
            placeholder="Коротко опишіть задачу або зручний час візиту"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full border border-white/15 bg-[#090B0E] px-3.5 py-2.5 text-sm text-[#F5F6F8] placeholder:text-[#7E8594] outline-none transition focus:border-white/65 resize-none"
          />
        </div>
      )}

      {!fieldError && errorMessage && (
        <p className="border border-red-500/40 bg-red-950/30 px-3.5 py-2 text-xs text-red-300">
          {errorMessage}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-12 items-center justify-center gap-2.5 bg-[#F5F6F8] px-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#07080A] transition hover:bg-white active:scale-[0.99] disabled:opacity-60 cursor-pointer"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Надсилаємо...</span>
            </>
          ) : (
            <>
              <span>Надіслати заявку</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>

        <span className="text-[11px] text-[#9CA3AF]">
          Відповідаємо з 09:00 · Без передоплати
        </span>
      </div>
    </form>
  );
}
