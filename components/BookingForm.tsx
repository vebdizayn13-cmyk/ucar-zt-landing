"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Loader2, PhoneCall } from "lucide-react";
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
          data.error ?? "Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте."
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
        "Помилка з’єднання. Зателефонуйте нам: +38 (098) 488-90-00."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-[#3B4D24]/30 bg-[#FAF7EE] p-4 text-[#1F2617]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#3B4D24] mt-0.5" />
          <div>
            <h4 className="font-display text-lg font-bold uppercase tracking-wide text-[#2A3819]">
              Заявку надіслано!
            </h4>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#4C5540]">
              {successText}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 rounded bg-[#3B4D24] px-3.5 py-2 text-xs font-bold text-[#F4EFE0] transition hover:bg-[#2A3819]"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                {SITE_CONFIG.phoneShort}
              </a>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="rounded border border-[#2A3819]/25 px-3.5 py-2 text-xs font-semibold text-[#2A3819] hover:bg-[#EAE3CB] cursor-pointer"
              >
                Нова заявка
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label htmlFor={`name-${source}`} className="sr-only">
            Ваше ім’я
          </label>
          <input
            id={`name-${source}`}
            type="text"
            autoComplete="name"
            placeholder="Ваше ім’я *"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldError === "name") setFieldError(null);
            }}
            className={`h-10 w-full rounded border bg-white px-3 text-sm text-[#1F2617] placeholder:text-[#78806D] outline-none transition ${
              fieldError === "name"
                ? "border-red-600 focus:border-red-700"
                : "border-[#C7BFA3] focus:border-[#3B4D24]"
            }`}
          />
        </div>

        <div>
          <label htmlFor={`phone-${source}`} className="sr-only">
            Телефон
          </label>
          <input
            id={`phone-${source}`}
            type="tel"
            autoComplete="tel"
            placeholder="Телефон (098...) *"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (fieldError === "phone") setFieldError(null);
            }}
            className={`h-10 w-full rounded border bg-white px-3 text-sm text-[#1F2617] placeholder:text-[#78806D] outline-none transition ${
              fieldError === "phone"
                ? "border-red-600 focus:border-red-700"
                : "border-[#C7BFA3] focus:border-[#3B4D24]"
            }`}
          />
        </div>
      </div>

      <div className={compact ? "grid grid-cols-1 sm:grid-cols-2 gap-2.5" : "space-y-2.5"}>
        <div>
          <label htmlFor={`car-${source}`} className="sr-only">
            Марка та модель авто
          </label>
          <input
            id={`car-${source}`}
            type="text"
            placeholder="Авто (напр., BMW F30)"
            value={car}
            onChange={(e) => setCar(e.target.value)}
            className="h-10 w-full rounded border border-[#C7BFA3] bg-white px-3 text-sm text-[#1F2617] placeholder:text-[#78806D] outline-none transition focus:border-[#3B4D24]"
          />
        </div>

        <div>
          <label htmlFor={`service-${source}`} className="sr-only">
            Оберіть послугу
          </label>
          <select
            id={`service-${source}`}
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="h-10 w-full rounded border border-[#C7BFA3] bg-white px-3 text-sm text-[#1F2617] outline-none transition focus:border-[#3B4D24] truncate"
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

      {!compact && (
        <div>
          <label htmlFor={`comment-${source}`} className="sr-only">
            Коментар
          </label>
          <textarea
            id={`comment-${source}`}
            rows={2}
            placeholder="Опишіть задачу або бажаний час візиту (необов’язково)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full rounded border border-[#C7BFA3] bg-white px-3 py-2 text-sm text-[#1F2617] placeholder:text-[#78806D] outline-none transition focus:border-[#3B4D24] resize-none"
          />
        </div>
      )}

      {errorMessage && (
        <p className="rounded border border-red-300 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-800">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full inline-flex items-center justify-center gap-2 rounded bg-[#4C622E] px-4 py-2.5 text-sm font-bold text-[#F4EFE0] shadow-sm transition hover:bg-[#3B4D24] active:scale-[0.99] disabled:opacity-60 cursor-pointer"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Надсилаємо...
          </>
        ) : (
          "Дізнатися вартість і записатися"
        )}
      </button>
    </form>
  );
}
