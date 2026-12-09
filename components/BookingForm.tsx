"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Loader2, PhoneCall, Send } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/lib/site-data";

interface BookingFormProps {
  defaultService?: string;
  source?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export function BookingForm({
  defaultService = "",
  source = "Hero-форма",
  compact = false,
  onSuccess,
}: BookingFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [car, setCar] = useState("");
  const [service, setService] = useState(defaultService);
  const [comment, setComment] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [successText, setSuccessText] = useState("");

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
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
      setErrorMessage("Вкажіть коректний номер телефону, наприклад 098 488 90 00.");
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
          data.error ?? "Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам."
        );
        return;
      }

      setStatus("success");
      setSuccessText(
        data.message ?? "Заявку прийнято! Майстер зв’яжеться з вами найближчим часом."
      );
      setName("");
      setPhone("");
      setCar("");
      setComment("");
      if (onSuccess) onSuccess();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Помилка з’єднання. Будь ласка, зателефонуйте +38 (098) 488-90-00."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-[#74D126]/35 bg-[#0c120d] p-5 text-left">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-[#74D126] mt-0.5" />
          <div>
            <h4 className="font-display text-lg font-bold text-white">
              Заявку надіслано!
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
              {successText}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[#74D126] px-4 py-2.5 text-sm font-bold text-[#07090b] transition hover:bg-[#85E038]"
              >
                <PhoneCall className="h-4 w-4" />
                {SITE_CONFIG.phoneShort}
              </a>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-white/35 hover:text-white cursor-pointer"
              >
                Надіслати ще одну
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div className={compact ? "grid grid-cols-1 sm:grid-cols-2 gap-3" : "space-y-3"}>
        <div>
          <label
            htmlFor={`name-${source}`}
            className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
          >
            Ваше ім’я *
          </label>
          <input
            id={`name-${source}`}
            type="text"
            autoComplete="name"
            placeholder="Наприклад, Олександр"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldError === "name") setFieldError(null);
            }}
            className={`w-full rounded-lg border bg-[#090c0e] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition ${
              fieldError === "name"
                ? "border-red-500 focus:border-red-400"
                : "border-white/15 focus:border-[#74D126]"
            }`}
          />
        </div>

        <div>
          <label
            htmlFor={`phone-${source}`}
            className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
          >
            Телефон *
          </label>
          <input
            id={`phone-${source}`}
            type="tel"
            autoComplete="tel"
            placeholder="+38 (098) 000-00-00"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (fieldError === "phone") setFieldError(null);
            }}
            className={`w-full rounded-lg border bg-[#090c0e] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition ${
              fieldError === "phone"
                ? "border-red-500 focus:border-red-400"
                : "border-white/15 focus:border-[#74D126]"
            }`}
          />
        </div>
      </div>

      <div className={compact ? "grid grid-cols-1 sm:grid-cols-2 gap-3" : "space-y-3"}>
        <div>
          <label
            htmlFor={`car-${source}`}
            className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
          >
            Марка та модель авто
          </label>
          <input
            id={`car-${source}`}
            type="text"
            placeholder="Напр., BMW F30 2.0 / VW Passat"
            value={car}
            onChange={(e) => setCar(e.target.value)}
            className="h-[42px] w-full rounded-lg border border-white/15 bg-[#090c0e] px-3.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-[#74D126]"
          />
        </div>

        <div>
          <label
            htmlFor={`service-${source}`}
            className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
          >
            Яка послуга цікавить
          </label>
          <select
            id={`service-${source}`}
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="h-[42px] w-full rounded-lg border border-white/15 bg-[#090c0e] px-3.5 text-sm text-white outline-none transition focus:border-[#74D126] truncate"
          >
            <option value="">Оберіть послугу</option>
            {SERVICES.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value="Інше питання / комплексна перевірка">
              Інше питання / комплексна перевірка
            </option>
          </select>
        </div>
      </div>

      {!compact && (
        <div>
          <label
            htmlFor={`comment-${source}`}
            className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5"
          >
            Коментар або симптоми (необов’язково)
          </label>
          <textarea
            id={`comment-${source}`}
            rows={2}
            placeholder="Опишіть коротко задачу, рік випуску або бажаний день візиту"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full rounded-lg border border-white/15 bg-[#090c0e] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-[#74D126] resize-none"
          />
        </div>
      )}

      {errorMessage && (
        <p className="rounded-lg border border-red-500/35 bg-red-950/40 px-3 py-2 text-xs font-medium text-red-200">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#74D126] px-5 py-3.5 text-sm font-extrabold uppercase tracking-wide text-[#07090b] shadow-[0_8px_24px_rgba(116,209,38,0.18)] transition hover:bg-[#85E038] active:scale-[0.99] disabled:opacity-60 cursor-pointer"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Надсилаємо заявку...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Дізнатися вартість і записатися
          </>
        )}
      </button>

      <p className="text-[11px] leading-relaxed text-zinc-400 text-center">
        Передзвонимо для уточнення деталей. Без спаму і нав’язування зайвих робіт.
      </p>
    </form>
  );
}
