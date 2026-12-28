# Knightalytics website

One-page site for Knightalytics, UCF's datathon. Built with Next.js (App Router), React, TypeScript and Tailwind CSS. Deploys on Vercel.

## Run it

```bash
npm install     # first time, and after pulling new changes
npm run dev     # then open http://localhost:3000
```

Other commands: `npm run build` (production build), `npm run lint` (check code style).

Making a change? Read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## Where things live

| To change…                                   | Edit this file                 |
| -------------------------------------------- | ------------------------------ |
| Any text, dates, FAQ, schedule, sponsors, team | `lib/content.ts`             |
| Colors (night-sky theme from AmStat UCF's club colors) | `app/globals.css` (the `:root` block at the top) |
| Fonts                                        | `lib/fonts.ts`                 |
| Section order / remove a section             | `app/page.tsx`                 |
| Browser tab title + Google description       | `meta` in `lib/content.ts`     |
| Images (logo, sponsor logos, team photos)    | put files in `public/`, then point to them from `lib/content.ts` |
| Switch between landing page and full site    | `site.showFullSite` in `lib/content.ts` |
| Links, emails, socials, Google Forms         | `lib/links.ts`                 |

## Components

Each section is its own file in `components/`:

- `Navbar.tsx` — sticky top bar, links, Register button, phone menu
- `Hero.tsx` — name, tagline, dates, location, buttons, host logo + countdown
- `Countdown.tsx` — live countdown (set `event.countdownTo` in `lib/content.ts`)
- `Stats.tsx` — row of big numbers (set `stats` to `[]` to hide it)
- `Landing.tsx` — top of the simple landing page: name, About, buttons, date, AmStat UCF logo in orbit, countdown
- `OrbitLogo.tsx` — the club logo with slowly spinning orbit rings (stops for "reduce motion")
- `Constellation.tsx` — scroll section where scattered stars form a bell curve (text in `constellation` in `lib/content.ts`)
- `HelpBuild.tsx` — "Help build Knightalytics" band on the landing page (links to the organizer form)
- `SponsorInterest.tsx` — "want to sponsor?" band on the landing page
- `About.tsx`, `Tracks.tsx`, `Schedule.tsx` (Day 1/Day 2 tabs), `Faq.tsx` (click to expand), `Sponsors.tsx`, `Team.tsx`, `Footer.tsx`

Small shared pieces are in `components/ui/`: `Section` (page width + spacing), `SectionHeading`, `Button`, `Placeholder` (dashed image boxes), `Icon` (social/menu icons).

## Landing page vs. full site

`site.showFullSite` in `lib/content.ts` picks what the home page shows:

- `false` (now): the simple landing page: event name, About, the "Join the Interest Form" and
  "Learn More" buttons, date, the AmStat UCF logo, the "stars → statistics" constellation, a short FAQ (`landingFaq`), a "Help build" band, and a sponsor band.
- `true`: the full site: `Hero`, `Stats`, `About`, `Tracks`, `Schedule`, `Faq`, `Sponsors`, `Team`.
  Fill in their content in `lib/content.ts` first.

## Forms (Google Forms)

Both forms are Google Forms. Their links live in `lib/links.ts`:

- `links.interestForm`: every Register / Interest button points here (through `event.registerUrl`).
- `links.helpBuildForm`: the "Help build Knightalytics" band (`helpBuild` in `lib/content.ts`).

Answers are saved by Google: open the form and check its **Responses** tab (you can link it to a Google Sheet).
Buttons that go to a form use `<Button newTab>`, which opens a new tab with `rel="noopener noreferrer"`.

## MLH website checklist

Based on MLH's organizer guide (guide.mlh.com → Hackathon Website). ✅ = built in, you fill in the content.

**Now: placeholder site (landing page)**

- ✅ Event date, at least the month: `event.dates`
- ✅ Pre-registration form with name, email, socials: the interest Google Form (`links.interestForm`)
- ✅ Team support email: `links.contactEmail` in `lib/links.ts` (footer)
- ✅ Social media links: `socials` (footer). Replace the `#` links; MLH mentions Facebook, Instagram, TikTok, LinkedIn.
- ✅ Date to come back for full details: `event.detailsReleaseDate`
- ✅ Basic FAQ for newcomers: `landingFaq`
- ✅ Sponsor interest: `links.sponsorEmail` + `SponsorInterest.tsx`

**Full site (`showFullSite: true`)**

- ✅ Landing: name, logo, dates, registration. Mentor/judge/volunteer interest goes on the "Help build" Google Form (`links.helpBuildForm`); the interest form is for participants.
- ✅ About + team, sponsors with logos and links, FAQ covering MLH's standard topics (`faq`)
- ✅ Footer: rules link, code of conduct, support email (`footerLinks`, `links.contactEmail`)

**Add at least one month before the event** (not built yet)

- [ ] Schedule with room numbers (the `location` field in `schedule`)
- [ ] Venue address and a map showing hacking, workshop, and rest areas
- [ ] One communication channel for updates (e.g. Discord), linked on the site
- [ ] Prizes and tracks (`tracks`)
- [ ] Speakers, judges, and mentors with short bios
- [ ] If you join the MLH season: switch registration to MyMLH and follow MLH's member-event requirements

**Accessibility:** text colors meet WCAG's 4.5:1 contrast minimum. Keep it that way if you change colors
(check with WebAIM's contrast checker), and give every image real `alt` text.

## Notes

- Anything in `[BRACKETS]` is a placeholder to replace.
- Files that start with `"use client"` (Navbar, Countdown, Schedule, Constellation) run in the browser because they react to clicks or time. Everything else is rendered ahead of time.
