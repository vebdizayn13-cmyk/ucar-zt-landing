# СТО U.CAR.ZT — Продаючий лендинг (Житомир)

Лендинг для автосервісу **СТО U.CAR.ZT** (м. Житомир, вул. Танкістів, 1, Крошня) з онлайн-записом та відправкою заявок у Telegram.

## Стек
- Next.js 15 (App Router, TypeScript)
- Tailwind CSS v4
- Lucide React
- API Route `/api/lead` із підтримкою Telegram Bot API

## Локальний запуск
```bash
bun install
bun run dev
```

## Налаштування Telegram-бота
1. Скопіюйте `.env.example` у `.env.local`.
2. Додайте змінні середовища:
   - `TELEGRAM_BOT_TOKEN` — токен бота від `@BotFather`
   - `TELEGRAM_CHAT_ID` — ID чату або групи для сповіщень
3. Додайте ці ж змінні у налаштуваннях проєкту на **Vercel** (Settings → Environment Variables).
