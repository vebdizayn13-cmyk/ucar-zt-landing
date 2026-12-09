import { NextResponse } from "next/server";

interface LeadPayload {
  name?: string;
  phone?: string;
  car?: string;
  service?: string;
  comment?: string;
  source?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function normalizeDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

export async function POST(request: Request) {
  let body: LeadPayload;
  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Некоректний формат запиту." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const car = (body.car ?? "").trim();
  const service = (body.service ?? "").trim();
  const comment = (body.comment ?? "").trim();
  const source = (body.source ?? "Лендинг U.CAR.ZT").trim();

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, field: "name", error: "Вкажіть ваше ім’я (мінімум 2 символи)." },
      { status: 400 }
    );
  }

  const phoneDigits = normalizeDigits(phone);
  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    return NextResponse.json(
      {
        ok: false,
        field: "phone",
        error: "Вкажіть коректний номер телефону (напр., 098 488 90 00).",
      },
      { status: 400 }
    );
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  const timestamp = new Intl.DateTimeFormat("uk-UA", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Europe/Kyiv",
  }).format(new Date());

  const lines = [
    "🟢 <b>Нова заявка з сайту СТО U.CAR.ZT</b>",
    "",
    `👤 <b>Ім’я:</b> ${escapeHtml(name)}`,
    `📞 <b>Телефон:</b> <code>${escapeHtml(phone)}</code>`,
    car ? `🚗 <b>Авто:</b> ${escapeHtml(car)}` : null,
    service ? `🔧 <b>Послуга:</b> ${escapeHtml(service)}` : null,
    comment ? `💬 <b>Коментар:</b> ${escapeHtml(comment)}` : null,
    "",
    `📍 <b>Джерело:</b> ${escapeHtml(source)}`,
    `🕒 <b>Час (Київ):</b> ${escapeHtml(timestamp)}`,
  ].filter(Boolean);

  if (botToken && chatId) {
    try {
      const telegramResponse = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: lines.join("\n"),
            parse_mode: "HTML",
            disable_web_page_preview: true,
          }),
        }
      );

      if (!telegramResponse.ok) {
        const errBody = await telegramResponse.text();
        console.error("Telegram API error:", errBody);
        return NextResponse.json(
          {
            ok: false,
            error:
              "Не вдалося доставити заявку в Telegram. Будь ласка, зателефонуйте +38 (098) 488-90-00.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "telegram",
        message: "Заявку надіслано! Майстер зв’яжеться з вами найближчим часом.",
      });
    } catch (error) {
      console.error("Telegram fetch failed:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Помилка з’єднання при відправці. Будь ласка, зателефонуйте +38 (098) 488-90-00.",
        },
        { status: 502 }
      );
    }
  }

  // Fallback mode when TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID are not yet configured in .env.local
  console.info("[U.CAR.ZT Lead Received - Demo/Local Mode]", {
    name,
    phone,
    car,
    service,
    comment,
    source,
    timestamp,
  });

  return NextResponse.json({
    ok: true,
    mode: "configured-pending",
    message:
      "Заявку зафіксовано! Щоб отримувати сповіщення миттєво в Telegram, додайте TELEGRAM_BOT_TOKEN та TELEGRAM_CHAT_ID у .env.local.",
  });
}
