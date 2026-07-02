# Church of Christ Thika — Website

A modern, fully responsive, accessible **static** website built with hand-written
**HTML5 + CSS3 + vanilla JavaScript only**. No frameworks, no build step. Open
`index.html` directly in any browser and it runs.

```
site/
├── index.html        ← all 14 sections (one page)
├── styles.css        ← design tokens + all component styles
├── script.js         ← nav, mobile menu, scroll reveals, form validation
├── README.md         ← this file
├── IMAGE-MANIFEST.md ← every photo, where it lives, its caption
└── images/           ← web-optimised photos + favicon.svg
```

---

## ⚠️ Read this first — two things to confirm

1. **Church name.** Your brief says **“Church of Christ Thika”**, so that is the
   name used throughout the site. However, the real **Bible-study flyer** in your
   photos reads **“THIKA TOWN CHURCH OF CHRIST”**. Please confirm which name is
   official and, if it differs, do a find-and-replace in `index.html`
   (it appears in the nav, hero, headings, footer, `<title>`, and meta tags).

2. **Map embed.** The Services section uses a Google Maps `<iframe>` pointed at
   `YMCA Thika`. If you preview inside certain sandboxes it may show
   *“Host not in allowlist”* — that is a sandbox network restriction only. **It
   loads normally in a real browser.** To pin an exact spot, open Google Maps →
   *Share → Embed a map* → copy the `<iframe>` and replace the one in the
   Services section.

---

## ✅ What is already REAL (pulled from your photos / flyer — not placeholder)

- **Weekly Bible Study** times and venue, taken straight from the flyer photo:
  Wed 8:30–10:00am, Wed 5:30–7:00pm, Fri 5:30–7:00pm at **YMCA Thika Hall**.
- The **Proverbs 3:5** verse featured on the flyer.
- Location framed as **Thika, Kiambu County, Kenya**.
- All **photography**, captions, palette, mission, vision and the seven core
  values (your supplied text, verbatim).

---

## ✍️ Every `[FILL IN: …]` placeholder to complete

Search `index.html` for `[FILL IN:` to jump to each. Grouped by section:

### Hero / Services schedule
- Sunday service time (appears in the hero “When & where” card, the Services
  schedule, and the footer — 3 spots)
- Exact building / street & nearest landmark for the meeting place

### What We Believe
- Refine the statement-of-faith wording with your eldership

### Sermons (3 cards)
- For each card: date, sermon title, one-line description
- (Optional) link each card to its audio/video

### Ministries
- Edit meeting day & contact for: Children’s & Youth; Women’s & Men’s Fellowship
- How to join Outreach & Evangelism

### Events (3 cards)
- For each: date, event title, short description, venue

### Leadership (4 cards)
- For each: name, role (pre-filled as Minister / Elder / Deacon / Bible Study
  Leader — edit freely), short bio
- Add a photo for each leader if you have one (drop into `images/`, then swap the
  placeholder avatar block for an `<img>`)

### Plan Your Visit
- Parking & arrival details
- Any children’s provision during the service

### Giving
- M-Pesa Paybill number, account name/number, and any other giving details

### Contact + Footer
- Phone number
- Email address
- Physical address line (currently the general Thika location)
- **Social links:** Facebook, YouTube, Instagram anchors are `href="#"` — replace
  with your real URLs (they appear in both the Contact section and the footer)

---

## 📨 The contact form

The contact form (name, email, message, reason, **prayer-request** checkbox)
is **front-end only**. It validates input and shows a success message, but does
**not** send anything yet. To make it live, wire the `submit` handler in
`script.js` to one of:

- A form service (Formspree, Web3Forms, Getform) — quickest, just set the
  form `action`/endpoint.
- Your own PHP/Node endpoint that emails the church inbox.

Until then, give visitors the phone/email as the primary contact.

---

## ♿ Accessibility & performance notes

- Semantic landmarks (`<header> <nav> <main> <section> <footer>`), a skip link,
  visible keyboard focus rings, and a keyboard-operable mobile menu (Esc closes).
- Every image has descriptive `alt` text and is **lazy-loaded** below the fold.
- Respects `prefers-reduced-motion` (reveal animations are disabled for users
  who ask for reduced motion).
- Colour palette chosen for WCAG-AA contrast on text.

## 🎨 Palette (derived from your photos)

| Token | Hex | Drawn from |
|---|---|---|
| Evergreen | `#1E3A2B` | the green trees / flyer green — brand, nav, footer |
| Olive / sage | `#5E7444` | the flyer’s sage tone — accents, eyebrows |
| Teal | `#2F7D8A` | baptismal water — secondary accent |
| Clay | `#B5532E` | Thika’s red earth — used sparingly for primary buttons |
| Bone / sand | `#F7F3EA` / `#EDE6D7` | warm neutral backgrounds |

Fonts: **Fraunces** (display) + **Figtree** (body), via Google Fonts.

---

## To go live

1. Complete the `[FILL IN: …]` items above.
2. Replace the map iframe and social links.
3. Wire the contact form to a backend/service.
4. Upload the whole `site/` folder to any static host (Hostinger, Netlify,
   GitHub Pages, or your VPS behind Nginx).
