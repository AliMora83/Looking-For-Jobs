

## Rebrand to "Looking For… Jobs"

Reposition the site from a Najia-Os-branded affiliate page into a clean funnel under the master brand **Looking For…**, with the current vertical being **…Jobs**. Najia-Os becomes the creator/personality driving social traffic in — not the site's name.

### Brand structure

- **Master brand:** Looking For…
- **Current category:** …Jobs (site = "Looking For… Jobs")
- **Creator/personality:** Najia-Os (social-media face, referenced in About + socials only)
- **Function:** Single-page funnel from social → curated job platforms

### Changes by section

**Navbar** (`Navbar.tsx`)
- Logo wordmark: `Looking For…` with `Jobs` as the italic accent (replaces `Najia-Os · jobs`).
- CTA button relabelled `Follow Najia-Os` stays, but visually secondary.
- Links unchanged (Top Picks, How It Works, About).

**Hero** (`Hero.tsx`)
- Eyebrow: `Looking For… Jobs`
- Headline stays: "Your next job is *already out there.*"
- Subcopy rewritten to lead with the site ("Looking For… Jobs curates the platforms that actually deliver"). Najia-Os mentioned as the curator, not the brand.
- Portrait label pill: `Curated by Najia-Os` (instead of "Najia-Os · Jobs Agent").
- Small trust line: `Free · No signup · Curated for job seekers`.

**StatsBar** (`StatsBar.tsx` + `data/stats.ts`)
- Remove commission stat entirely. New four stats, user-benefit framed:
  - `1.5M+` Remote jobs listed
  - `3` Hand-picked platforms
  - `100%` Vetted for real jobs
  - `0` Ads or sponsored picks

**How It Works** (`data/steps.ts`)
- Keep structure; light copy pass to remove any earnings framing (current copy is already user-focused, minor tightening only).

**TopPicks / AffiliateCard** (`data/affiliates.ts`, `AffiliateCard.tsx`)
- Keep all 3 partners and outbound URLs.
- **Remove the `commission` field display** from the card (drop "50% lifetime commission", "$12 per signup", "35% recurring").
- Replace with a **user-benefit line** ("why it's worth your click"):
  - Remote Rocketship → `Remote-only. Updated daily.`
  - FlexJobs → `Every listing hand-vetted. No scams.`
  - SolidGigs → `Top 1% of freelance gigs, weekly.`
- Rewrite taglines to focus on fit/trust, not earnings. Badges kept but neutralised ("Editor's pick", "Scam-free", "For freelancers").
- `AffiliateCard.tsx`: rename the `commission` slot to a `benefit` slot (same visual position, new semantic).

**About** (`About.tsx`)
- Reframe: Najia-Os is introduced as the **creator behind Looking For… Jobs** — the social personality curating the picks. Keep portrait + socials. Remove any implication she *is* the brand.
- Pull quote kept.
- Body copy rewritten: "Looking For… Jobs is part of the *Looking For…* ecosystem — a series of curated funnels for people searching for something specific. Najia-Os curates this one."

**Footer** (`Footer.tsx`)
- Wordmark: `Looking For…` with italic `Jobs`.
- Remove the line `Affiliate commissions earned on referrals.` Replace with neutral `Curated links. We may earn a referral fee at no cost to you.` (keeps FTC-safe disclosure without commission-rate language).
- Copyright: `© 2026 namka.cloud · Part of the Looking For… ecosystem`.

**Meta / SEO** (`index.html`)
- `<title>`: `Looking For… Jobs · Curated Remote Work & Career Platforms`
- Meta description + OG tags rewritten around "Looking For… Jobs". Najia-Os removed from title tags.

**Data model cleanup** (`data/affiliates.ts`)
- Replace the `commission: string` field with `benefit: string` across the 3 entries and the `Affiliate` interface, to eliminate commission language at the source.

### Technical notes

- No new dependencies, no routing changes — still a single-page funnel at `/`.
- Color tokens, fonts, starfield, animations all preserved.
- TypeScript interface change in `affiliates.ts` propagates to `AffiliateCard.tsx` (one rename: `commission` → `benefit`).
- Accessibility: skip link, semantic sections, and aria labels updated to the new brand name.

### Files touched

- `index.html`
- `src/components/Navbar.tsx`
- `src/components/Hero.tsx`
- `src/components/StatsBar.tsx` (no logic change, via data)
- `src/components/AffiliateCard.tsx`
- `src/components/About.tsx`
- `src/components/Footer.tsx`
- `src/data/stats.ts`
- `src/data/affiliates.ts`
- `src/data/steps.ts` (minor copy)

No files added or deleted.

