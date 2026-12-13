# Velislav Stroy

Официален уебсайт на Velislav Stroy — разчистване, къртене и демонтаж, извозване на отпадъци и основни ремонти в София и София-област.

Изграден с [Next.js](https://nextjs.org) (App Router), React, TypeScript и Tailwind CSS.

## Страници

| Път | Съдържание |
| --- | --- |
| `/` | Начална страница |
| `/uslugi/razchistvane` | Разчистване |
| `/uslugi/kartene-i-demontazh` | Къртене и демонтаж |
| `/uslugi/izvozvane` | Извозване на отпадъци |
| `/uslugi/osnovni-remonti` | Основни ремонти |
| `/galeriya` | Галерия с всички снимки и lightbox |
| `/kontakti` | Контакти |

`/sitemap.xml` и `/robots.txt` се генерират автоматично.

## Разработка

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build
```

## Конфигурация

Всички данни за фирмата (телефон, Viber, Facebook, район, текстове за SEO) са на едно място: `src/lib/site-config.ts`.
Услугите са в `src/lib/services.ts`, а снимките в галерията — в `src/lib/gallery.ts` (файловете са в `src/assets/gallery`).

Публичният адрес на сайта се използва за canonical линкове, Open Graph, sitemap и структурирани данни:

| Променлива | Описание |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Пълен адрес на сайта, напр. `https://www.velislavstroy.bg`. |

Ако променливата липсва, във Vercel автоматично се използва `VERCEL_PROJECT_PRODUCTION_URL`, а локално — `http://localhost:3000`. Вижте `.env.example`.

## Анализи

Кликовете върху телефон, Viber, Facebook и галерията се изпращат към `window.dataLayer` и като събитие `vs:track` на `window` (`src/lib/analytics.ts`). Не е включен външен скрипт — при нужда може да се добави Google Tag Manager или друга услуга, която чете `dataLayer`.

## Публикуване във Vercel

1. В [Vercel](https://vercel.com/new) изберете **Add New → Project** и импортирайте GitHub хранилището `velislav-stroy`.
2. Framework Preset: **Next.js** (засича се автоматично). Командите по подразбиране не се променят.
3. При наличие на собствен домейн го добавете от **Settings → Domains** и задайте `NEXT_PUBLIC_SITE_URL` в **Settings → Environment Variables** (Production), след което направете нов deploy.
4. Всяко следващо `git push` към `main` публикува нова версия автоматично.
