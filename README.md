# Al-Mumtaz Academy, Keffi: Website

Next.js 14 + TypeScript + Tailwind. No database or backend is needed: the
contact and alumni forms open WhatsApp or the visitor's email app with the
message ready to send.

## Run it on your computer

You need Node.js 18.17 or newer (https://nodejs.org).

```bash
npm install
npm run dev        # then open http://localhost:3000
```

To build the production version: `npm run build` then `npm start`.

## Where to change things

| What | File |
| --- | --- |
| School name, phone, WhatsApp, email, address, Facebook | `lib/school.ts` |
| News and events | `lib/news.ts` |
| Brand colours | `tailwind.config.ts` |
| Logo (header and footer) | `public/logo.png` |
| Hero (home page) photo | `public/hero-almumtaz.jpg` (used in `app/components/HeroSlideshow.tsx`) |
| Browser tab icon | `app/icon.png` |
| Page text | `app/<page>/page.tsx` |

## The website assistant (chat bubble)

A floating chat assistant appears on every page. It needs no internet, no API
and no cost: it matches the visitor's question against `lib/knowledge.ts`,
forgiving typos and word endings. When it has no answer, it offers to send the
visitor's question to the school's WhatsApp.

To teach it something new, open `lib/knowledge.ts`, copy an entry, and change
its `keywords` (what visitors might type, including Hausa words), `answer`,
and optional `links` and `chips`. Entries marked `CONFIRM` hold general
information and should be replaced with the school's real details. The
matching logic lives in `lib/assistant.ts` and the look in
`app/components/ChatAssistant.tsx`.

## Adding photos later

Pages such as Leadership, Alumni, Campus Life and News use dashed
"Photo coming soon" frames (`app/components/PhotoSlot.tsx`). Put your
photo in `public/` and replace the frame with:

```tsx
<Image src="/your-photo.jpg" alt="Describe the photo" width={800} height={600} className="rounded-2xl" />
```

## Important before going live

- The photos inside `public/campus`, `public/archives`, `public/directors`,
  `public/founder.png`, `public/hero-1..4.jpg`, `public/slide*.jpg`, `public/news*` and `public/contact-background.png` came from the original
  template (another school). The new pages do not use them. Replace or delete
  them before publishing.
- Fill in the placeholder text marked `TODO` (history, leaders, fees, dates).
- Set `NEXT_PUBLIC_SITE_URL` to your real domain when you deploy.
