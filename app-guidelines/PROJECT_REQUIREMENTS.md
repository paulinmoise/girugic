# PROJECT_REQUIREMENTS.md

## 1) Project Overview

- **What**: Girugi is a multilingual “Korea Life Hub” for foreigners living in (or moving to) Korea: guides + food directory + events + safer community + legal help (request form + disclaimers).
- **Who**: New Arrivers, working professionals/teachers, long‑term foreigners; secondary: pre‑arrival planners.
- **Goal (activation)**: Complete onboarding → finish ≥1 guide within 7 days → save progress → use search to find related help.
- **Reference docs**: [`app-guidelines/product-brief.md`](app-guidelines/product-brief.md), [`app-guidelines/girugi-prd.md`](app-guidelines/girugi-prd.md), [`app-guidelines/mermaid-code.md`](app-guidelines/mermaid-code.md)
- **Language**: EN/KR UI across critical flows, with an in-app toggle.
- **Privacy**: Location permission is requested only when needed for food search; no continuous location history stored.
- **Trust & safety**: Reporting + moderation are MVP scope; legal help is informational + “request consultation” with strong disclaimers.

## 2) Tech Stack

| Area | Technology | Purpose |
|---|---|---|
| Mobile app | React Native + Expo | iOS/Android app (Phase 1 ships mobile-only). |
| Backend | Supabase (Auth + Postgres + Storage + RLS) | Accounts, profiles, progress, saves, forum, events, moderation, admin data. |
| Search v0 | Postgres Full-Text Search (via Supabase) | Search across Guides/Events/Forum; route food intent to directory. |
| Maps/Places | “Places provider” behind server proxy | Nearby restaurants + metadata; protect API keys. |
| Admin CMS | Next.js (internal) | Guides/events management + moderation queue + audit visibility. |
| Analytics | PostHog or Amplitude | Core activation + food/search + safety events. |
| Notifications | Expo Push Notifications | Reminders + replies (minimal early). |
| Hosting | Supabase + Vercel | Backend + admin hosting; proxy endpoints if needed. |

## 3) Dependencies (npm packages)

- **Mobile (Expo/RN)**:
  - `expo`, `react`, `react-native`
  - Navigation: `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`, `react-native-screens`, `react-native-safe-area-context`
  - Supabase: `@supabase/supabase-js`, `expo-secure-store`
  - i18n: `i18next`, `react-i18next`, `expo-localization`
  - UI helpers (as needed): `@expo/vector-icons`, `react-native-svg`, `expo-linear-gradient`, `expo-blur`
  - Forms/validation (recommended): `react-hook-form`, `zod`, `@hookform/resolvers`
- **Admin (Next.js)**:
  - `next`, `react`, `react-dom`, `@supabase/supabase-js`

## 4) Design System

- **Source of truth**: `app-guidelines/STYLE_GUIDE.MD` (do not duplicate; all UI must comply).

## 5) Screen Sections (spec index)

| Section | Spec | 1‑line description |
|---|---|---|
| Design vibe | [`0.design-general-vibe.md`](app-sections/0.design-general-vibe.md) | Visual direction keywords, colors, and core UI motifs (cards/pills/dock). |
| Splash | [`1.splash.md`](app-sections/inspo-screens/1.splash-auth/1.splash.md) | Splash screen layout/animation guidance for RN implementation. |
| Auth landing | [`2.login-chooser.md`](app-sections/inspo-screens/1.splash-auth/2.login-chooser.md) | Login chooser/marketing-style auth entry screen spec. |
| Sign up | [`3.sign-up.md`](app-sections/inspo-screens/1.splash-auth/3.sign-up.md) | Email/password sign-up screen spec incl. validation + success modal. |
| Sign up (error) | [`4.error-state.md`](app-sections/inspo-screens/1.splash-auth/4.error-state.md) | Sign-up screen variant showing password field error state. |
| Log in | [`5.log-in.md`](app-sections/inspo-screens/1.splash-auth/5.log-in.md) | Email/password login screen spec with “keep me signed in” + socials. |
| Log in (rate limit) | [`6.login-error.md`](app-sections/inspo-screens/1.splash-auth/6.login-error.md) | Login error + countdown lockout UI and related support/trust modules. |
| Forgot password | [`7.forgot-password.md`](app-sections/inspo-screens/1.splash-auth/7.forgot-password.md) | Password reset request flow with footer CTA + help/safety sections. |
| Reset link hub | [`8.reset-link.md`](app-sections/inspo-screens/1.splash-auth/8.reset-link.md) | Email link confirmation hub (inbox/verified/resend/expired + toast). |
| Onboarding start | [`1.onboarding-start.md`](app-sections/inspo-screens/2.onboarding/1.onboarding-start.md) | Step 1 onboarding intro screen; scrollable; data-driven sections; CTAs. |

## 6) File Structure (recommended)

```
app-guidelines/                 # PRD + style guide + diagrams (source docs)
app-sections/                   # screen specs + inspo assets (do not edit lightly)
apps/
  mobile/                       # Expo RN app
    app/                        # screens/routes (or screens/ if not using a router)
      screens/
      components/
      theme/
      i18n/
    src/                        # shared domain logic (api, state, utils)
  admin/                        # Next.js internal CMS/moderation tool
    src/
packages/                       # optional shared modules (ui tokens, types, config)
```

## 7) Responsive Requirements (breakpoints)

- **Mobile RN (dp width guidance)**: **≤360** compact, **361–430** standard, **431–599** large phones, **≥600** tablet.
- **Admin web (px)**: **768**, **1024**, **1280** (tablet → desktop → wide).


