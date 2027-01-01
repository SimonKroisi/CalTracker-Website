# CalTracker — Canonical Product Context for SEO Content

> **This file is the single source of truth for every content generator.**
> No article, comparison, or tool page may claim anything about CalTracker that is not in this file.
> If a fact is missing here, verify it in the app (or ask Simon) and add it here first — never invent it.
> Full feature detail lives in [CALTRACKER_FEATURES.md](../CALTRACKER_FEATURES.md); this file is the distilled, safe-to-publish subset.

## What CalTracker is

- AI-powered **calorie & nutrition tracking app** for **Android and iOS** (Flutter).
- Website: **https://caltracker.eu** · Contact: caltracker.app@gmail.com
- Google Play: `https://play.google.com/store/apps/details?id=com.trackerapp.caltracker`
- App Store: `https://apps.apple.com/app/caltracker-ai-calorie-counter/id6760666203`
- Primary market: English-speaking users; EU-based developer (prices in EUR). German pages exist since 2027-01-01 under `/de/`.

## The 5 logging methods (core value prop)

1. **Database search** — FatSecret (primary) + OpenFoodFacts (fallback); branded and generic foods.
2. **AI photo scanner** — snap a meal photo, AI estimates calories + macros. One AI model for everyone, no model choice. Editable description before analysis.
3. **Barcode scanner** — OpenFoodFacts lookup, torch + camera-flip support.
4. **Quick add** — type calories (optionally macros) directly; auto-categorized by time of day.
5. **My Meals** — save custom meals for one-tap re-logging.

## What it tracks

- **Calories** (animated progress ring, color-coded), 90+ days of history.
- **Macros**: protein, carbs, fat with customizable goals (default 30/50/20). Micronutrients are Pro only and estimated.
- **Water** (quick-add buttons, default goal 2,500 ml).
- **Weight** (kg/lbs, trend chart, BMI gauge, expected-vs-actual, **goal feasibility probability** — % chance of hitting target weight by target date).
- **Intermittent fasting timer** (Pro).
- **Friends**: streaks, shared stats, invitations (Free).
- **Steps & active calories** via Google Health Connect (Android) / Apple Health (iOS).

## Goals & science

- Calorie goal computed with the **Mifflin-St Jeor equation** (weight, height, age, gender, 5 activity levels, goal type lose/maintain/gain, configurable deficit/surplus).
- Estimated weekly weight change shown; custom calorie override available.

## Daily AI evaluation

- AI scores each day **0–100** with rating (Excellent/Good/Average/Poor).
- Paid tiers add sub-scores (macro balance, meal timing, food quality, hydration), strengths/improvements, goal-specific advice, food-swap tips (Pro).

## Differentiators to lead with (all true, all verifiable)

1. **Partial offline logging** once signed in: quick add, editing existing entries, water, weight, history/statistics all work without internet. About 1,275 staple foods (BLS for AT/DE/CH, USDA elsewhere), some restaurant chains and the downloaded regional food index are searchable offline. New barcodes, online search and AI photo scans need a connection. Real but modest edge — don't oversell as "fully offline."
2. **Cheap**: one paid plan, Pro **€4.99/mo or €39.99/yr** (from 2026-12-30). Undercuts MyFitnessPal Premium (~$19.99/mo), Cal AI (~$9.99/mo), Cronometer Gold (~$10.99/mo). Free tier is genuinely usable (all core tracking free forever).
3. **Editable before analysis**: add or correct a description before the AI reads the photo.
4. **Daily AI evaluation** — scores the whole day, not just individual meals.
5. **Privacy-friendly**: EU developer, GDPR-conscious, data deletion available on request.

## Pricing (verify before every publish — may change)

| Tier | Price | Key limits |
|------|-------|-----------|
| Free | €0 forever | All core tracking; 10 AI scans in total (not per day); basic daily score once a day; cloud sync automatic |
| Pro | €4.99/mo · €39.99/yr | AI under fair use (no "unlimited"), full daily insights, micronutrients, fasting, food-swap tips |

> ⚠️ The free quota (10 scans in total, checked in the app code on 2027-01-01) has changed before. Check it again before publishing a number, otherwise say "a limited number of free AI scans".

## Also true (usable when relevant)

- Cloud sync (Firebase) across devices; smart diff-based.
- Meal reminders, water reminders, weight reminders.
- Streaks with server-side validation.
- Light/dark/system themes, Material Design 3, metric + imperial units.
- Customizable drag-and-drop dashboard.
- In-app support system.

## Never claim (features CalTracker does NOT have)

- ❌ **No-account / anonymous / guest mode** — REMOVED as of 2026-07-13. Account creation (email, Google, or Apple) is now mandatory at onboarding; there is no skip option. Do not describe CalTracker as "no sign-up" or "works without an account" anywhere.
- ❌ **"Fully offline" / "100% offline" / "offline core" as a blanket claim** — CORRECTED as of 2026-07-13. Only say specifically what works offline: staple foods and the downloaded food index, quick add, editing entries, water, weight, history/stats, and cached-barcode rescans. Fresh barcodes, online search and AI scans need internet.
- ❌ CSV export (not in the app code as of 2027-01-01)
- ❌ Choice of AI model
- ❌ Micronutrients or fasting timer as free features (both are Pro)
- ❌ Recipes, meal plans, or recipe import
- ❌ Public social feed or forum (friends do exist)
- ❌ Coaching (human or programmatic courses à la Noom)
- ❌ Web app / desktop version
- ❌ A complete restaurant menu database (only a few chains in AT/DE)
- ❌ Direct Garmin/Fitbit/Whoop integrations (only Health Connect / Apple Health)
- ❌ "Doctor-approved", "clinically proven", or any medical claims

## Voice

- Practical, honest, first-person-plural developer voice ("we built CalTracker because…") where a persona is needed.
- Concede competitor strengths plainly (MyFitnessPal's database size, Cronometer's micronutrients, MacroFactor's adaptive TDEE). Credibility converts better than hype.
- Health disclaimer on anything advising calorie targets: not medical advice, consult a professional for medical conditions/eating disorders.
