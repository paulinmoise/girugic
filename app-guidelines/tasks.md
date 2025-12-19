# tasks.md — Girugi build checklist
Source docs:
- `PROJECT_REQUIREMENTS.md`
- `app-guidelines/girugi-prd.md`
- `app-guidelines/mermaid-code.md`
- `app-guidelines/STYLE_GUIDE.MD`
- `app-sections/` (pixel specs)

Conventions:
- Use checkboxes to track progress: `- [ ]` / `- [x]`
- “P0” = Phase 1 ship-blocking per PRD

---

## Phase 1: Project setup tasks

### Repo + structure (align with `PROJECT_REQUIREMENTS.md`)
- [x] Create the recommended monorepo structure (or confirm an alternative):
  - [x] `apps/mobile/` (Expo RN app)
  - [x] `apps/admin/` (Next.js internal CMS)
  - [x] Optional `packages/` for shared `types/` + tokens
- [x] Add a top-level `README.md` describing how to run:
  - [x] Mobile app
  - [x] Admin CMS
  - [x] Supabase local / remote env setup

### Design system enforcement (must comply with `app-guidelines/STYLE_GUIDE.MD`)
- [x] Implement design tokens + theme layer (tokens → light/dark mapping)
- [x] Add “no raw colors” guardrails:
  - [x] Disallow hex literals in app UI code except token files
  - [x] Disallow non-token spacing/radius values (use token scale)
- [x] Add core reusable UI components required by the style guide (minimum set):
  - [x] `Button` (variants: primary/secondary/tertiary/danger; states: disabled/loading)
  - [x] `IconButton` (with `accessibilityLabel`)
  - [x] `Input` (label + error slot; variants incl. password)
  - [x] `Card` (default/interactive/info/warning)
  - [x] `Banner` (info/warning/error minimal)
  - [x] `Toast` (2–4s; max 2 stacked)
  - [x] `Skeleton` for list loading
- [x] Implement the **Floating Bottom Dock** (5 tabs) matching spec:
  - [x] Tabs: Home, Guides, Food, Events, Community
  - [x] Blur/translucent pill + active navy circle + gold icon (per style guide)

### Mobile app foundations (React Native + Expo per `PROJECT_REQUIREMENTS.md`)
- [x] Initialize Expo RN app (TypeScript)
- [x] Install baseline dependencies (per `PROJECT_REQUIREMENTS.md`):
  - [x] Navigation (`@react-navigation/*`, `react-native-screens`, `react-native-safe-area-context`)
  - [x] Supabase client + secure storage (`@supabase/supabase-js`, `expo-secure-store`)
  - [x] i18n (`i18next`, `react-i18next`, `expo-localization`)
  - [x] Icons (`@expo/vector-icons`) + optional `lucide-react-native` (style guide)
  - [x] Forms/validation (`react-hook-form`, `zod`, `@hookform/resolvers`) (recommended)
- [ ] Configure environment variables (Supabase URL/anon key; analytics key; places proxy base URL)
- [ ] Add a global error boundary + basic crash reporting hook (placeholder vendor ok)

### Localization (EN/KR) (P0 per PRD)
- [ ] Set up i18n resources for EN/KR and a language toggle (app-wide)
- [ ] Define translation key conventions and lint for missing keys

### Auth + data layer (Supabase) (P0 per PRD)
- [x] Create Supabase project (or local) + store config
- [ ] Define DB schema + RLS for P0 entities (per `app-guidelines/girugi-prd.md`):
  - [ ] Users/profiles (display name, preferred language, city/district, visa context, interests)
  - [ ] Food preferences + consent flags
  - [ ] Guide progress (per-user step completion)
  - [ ] Saved items (guides/events/restaurants)
  - [ ] Forum posts/comments + reports
  - [ ] Events + RSVPs
  - [ ] Legal help consultation requests + disclaimers logging
  - [ ] Admin/mod audit log (admin actions + moderation actions)
- [ ] Implement Supabase auth flow skeleton:
  - [ ] Sign up (email/password)
  - [ ] Login
  - [ ] Password reset flow (email link)
  - [ ] Session persistence + refresh

### Search v0 (P0 per `PROJECT_REQUIREMENTS.md` / PRD)
- [ ] Plan Postgres Full-Text Search indexing for Guides/Events/Forum
- [ ] Define “intent routing” rule for Food queries (per PRD + mermaid)

### Places provider proxy (P0 per `PROJECT_REQUIREMENTS.md` / PRD)
- [ ] Create server-side proxy endpoint (edge function / API) to protect API keys
- [ ] Define minimal provider response contract for restaurants (id/name/coords/hours/tags)

### Admin CMS foundations (Next.js) (P0 per `PROJECT_REQUIREMENTS.md` / PRD)
- [x] Scaffold `apps/admin` (Next.js) with Supabase admin client
- [ ] Implement admin auth + RBAC gates (Admin/Moderator)
- [ ] Create minimal pages skeleton:
  - [ ] Guides CRUD + publish/unpublish
  - [ ] Events CRUD + cancel
  - [ ] Moderation queue (reports)
  - [ ] Experts list (for legal referral layer)
  - [ ] Audit logs viewer

### Analytics + instrumentation (P0 per `app-guidelines/girugi-prd.md` §14)
- [ ] Pick analytics vendor (PostHog or Amplitude) and add SDK (mobile)
- [ ] Implement core events:
  - [ ] `onboarding_started`, `onboarding_completed`
  - [ ] `guide_opened`, `guide_step_completed`, `guide_completed`
  - [ ] `search_submitted`
  - [ ] `forum_post_created`, `content_reported`
  - [ ] `event_rsvp`
  - [ ] Food events: `food_search_opened`, `food_search_submitted`, `food_results_loaded`, `restaurant_card_clicked`, `restaurant_detail_viewed`, `dietary_filter_changed`
- [ ] Add privacy constraints to analytics (no raw post content, no exact addresses) per PRD §14.3

### QA + CI basics (P0 per `app-guidelines/girugi-prd.md` §15)
- [ ] Add unit test harness for domain logic (filters, permissions gating)
- [ ] Add E2E smoke plan (onboarding → guide → food → forum → RSVP) (can be TODO)
- [ ] Add dependency vulnerability scanning + secret scanning (per PRD §11)

---

## Phase 2: Build each section (reference section spec files)

### A) Design vibe → translate into tokens + patterns
Reference: `app-sections/0.design-general-vibe.md`, `app-guidelines/STYLE_GUIDE.MD`
- [ ] Implement tokens/theme to match vibe doc (colors, typography, effects)
- [ ] Verify dock visual spec (floating pill + blur + active gold icon)
- [ ] Verify spacing/radius scale matches style guide (no arbitrary values)

### B) Splash + Auth funnel (pixel specs)

#### Splash
Reference: `app-sections/inspo-screens/1.splash-auth/1.splash.md`
- [x] Implement `SplashScreen` exactly per spec (layout + animations)
- [x] Add loading timing placeholder + next-route placeholder

#### Auth landing / login chooser
Reference: `app-sections/inspo-screens/1.splash-auth/2.login-chooser.md`
- [x] Implement `LoginChooserScreen` exactly per spec (hero image, content sections, CTA/footer)
- [x] Wire placeholders for back, language toggle, create account, login, forgot password, terms/privacy, resource rows, socials

#### Sign up
Reference: `app-sections/inspo-screens/1.splash-auth/3.sign-up.md`
- [ ] Implement `SignUpScreen` exactly per spec (password validation rules + success modal)
- [ ] Ensure “Create Account” disabled until Terms checked
- [ ] Implement password strength UI + requirements checklist
- [ ] Wire placeholders for socials + support links + continue setup

#### Sign up (error state)
Reference: `app-sections/inspo-screens/1.splash-auth/4.error-state.md`
- [ ] Implement `SignUpErrorStateScreen` (password field error visuals + helper text)
- [ ] Ensure initial values match spec (prefilled fields)

#### Log in
Reference: `app-sections/inspo-screens/1.splash-auth/5.log-in.md`
- [ ] Implement `LoginScreen` exactly per spec (keep me signed in, social buttons, trust modules)
- [ ] Wire placeholders for all interactions

#### Log in (rate limit error)
Reference: `app-sections/inspo-screens/1.splash-auth/6.login-error.md`
- [ ] Implement `LoginErrorScreen` (countdown lockout, banner, disabled login until timer)
- [ ] Ensure password input error state + shake animation behavior

#### Forgot password
Reference: `app-sections/inspo-screens/1.splash-auth/7.forgot-password.md`
- [ ] Implement `ForgotPasswordScreen` (header lang toggles, email input, bottom sticky footer CTA)
- [ ] Email validation drives CTA enabled/disabled state
- [ ] Wire placeholders for support + footer actions

#### Reset link hub (multi-state)
Reference: `app-sections/inspo-screens/1.splash-auth/8.reset-link.md`
- [ ] Implement `ResetLinkScreen` with states:
  - [ ] Inbox confirmation
  - [ ] Verified success
  - [ ] Resend flow (+ rate limit notice)
  - [ ] Expired state
  - [ ] Toast: “Email Sent Successfully”
- [ ] Remove/guard any “dev switcher” UI before production

### C) Onboarding (start)
Reference: `app-sections/inspo-screens/2.onboarding/1.onboarding-start.md`, `app-guidelines/mermaid-code.md`
- [ ] Implement `OnboardingStartScreen` pixel-close (scroll, max width, data-driven sections)
- [ ] Wire handlers: `onPressPersonalize`, `onPressSkip`, `onPressLanguageToggle`, `onPressPrivacy`, `onPressTerms`, `onPressHelp`
- [ ] Verify counts are data-driven (benefits=3, unlock tiles=4, steps=3)

### D) Remaining Phase 1 MVP modules (create specs if missing, then implement)
Reference: `PROJECT_REQUIREMENTS.md`, `app-guidelines/girugi-prd.md`, `app-guidelines/mermaid-code.md`

#### Onboarding steps (beyond start) (P0)
- [ ] Create missing section spec files for onboarding steps 2+ (EN/KR):
  - [ ] Language select
  - [ ] Visa context
  - [ ] City/district
  - [ ] Interests
  - [ ] Food preferences + consent
- [ ] Implement those screens + persist to Supabase profile tables

#### Home dashboard (P0)
- [ ] Create section spec for Home dashboard (continue guide, “What to eat?”, saved events, forum highlights)
- [ ] Implement Home screen + empty/loading/offline states (style guide requirement)

#### Guides (P0)
- [ ] Create section specs for Guides Hub + Guide Detail (steps checklist + progress)
- [ ] Implement Guides tab:
  - [ ] Categories: Survival / Visa / Housing
  - [ ] Guide detail with checklist
  - [ ] Persist progress + offline-safe behavior (PRD guide scenarios)

#### Global Search v0 (P0)
- [ ] Create section spec for Search screen (scopes + routing)
- [ ] Implement search indexing + query UI:
  - [ ] Search Guides/Events/Forum via Postgres FTS
  - [ ] Route food intent to Food tab/search entry

#### Food directory v0 (P0 hero feature)
Reference: `app-guidelines/girugi-prd.md` “Food Preference Search & Nearby Restaurant Recommendations” spec
- [ ] Create section specs for:
  - [ ] Food entry/search screen
  - [ ] Filters drawer (radius/budget/dietary/strict mode)
  - [ ] Results list (badges + unknown warnings)
  - [ ] Restaurant detail (directions/call/save/share/report)
  - [ ] Provider down / cached results / retry screen
- [ ] Implement location permission gating (ask only when needed) + manual city fallback
- [ ] Implement filtering rules + “Unknown metadata” disclaimers
- [ ] Implement reporting for restaurants
- [ ] Instrument required food analytics events

#### Events (P0)
- [ ] Create section specs for Events list + Event detail
- [ ] Implement:
  - [ ] List with loading/empty/error states
  - [ ] Save/RSVP flows + failure handling

#### Community forum + moderation (P0)
- [ ] Create section specs for Forum home/categories, post list, post detail, compose, report flow
- [ ] Implement:
  - [ ] Post + comment create
  - [ ] Report content flow (reasons: scam/harassment/misinformation/other)
  - [ ] Basic moderation surfaces (hide/remove, mute/ban) (admin/mod)

#### Legal help (minimal) (P0)
- [ ] Create section specs for Legal Help hub + request consultation form
- [ ] Implement “informational only / not legal advice” disclaimers everywhere required
- [ ] Implement consultation request submit + admin intake view

#### Admin CMS v0 (P0)
- [ ] Implement minimal CMS screens in `apps/admin` (guides/events/moderation/audit)
- [ ] Enforce RBAC permissions matrix (User/Moderator/Admin) from PRD

#### Privacy + safety (P0)
- [ ] Verify “no continuous location history stored” end-to-end (PRD + requirements)
- [ ] Implement audit logging for admin/mod actions (PRD §10)
- [ ] Implement rate limits (login attempts, posting, reporting) (PRD §9)


