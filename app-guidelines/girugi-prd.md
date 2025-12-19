# Girugi – (PRD) V4

Version: 4  
Date: 2025-12-18

---

## 1. App Overview

### 1.1 What is Girugi?

Girugi is a multilingual “Korea Life Hub” for foreigners living in or moving to Korea, combining step-by-step guides, curated discovery, events, and a safer community in one app.

At MVP, Girugi focuses on:

- Guides (visa, housing, survival essentials) with progress tracking
    
- Directory v0: Food Preference Search + nearby restaurant recommendations
    
- Events list + save/RSVP
    
- Community forum + basic moderation
    
- Legal help / expert referral layer (with strong disclaimers)
    

### 1.2 Positioning Sentence

“Girugi is a multilingual life-support app that helps foreigners in Korea navigate visas, housing, culture, and community by combining practical guides, curated services, and a trusted social layer in one place.”

### 1.3 Core Problems Girugi Solves (mapped to segments)

Core Problems (numbered for traceability):

- CORE_PROBLEM #1: Scattered information across blogs/groups/chats/outdated sites
    
- CORE_PROBLEM #2: Risk of serious mistakes (visa, housing scams, contracts)
    
- CORE_PROBLEM #3: Language + cultural barriers when interpreting rules/docs
    
- CORE_PROBLEM #4: Social isolation and lack of trusted community pathways
    

Mapping to segments:

- New Arrivers → #1, #2, #3, #4
    
- Working Professionals/Teachers → #1, #2, #3, #4
    
- Long-term Foreigners → #1, #2, #3 (tax/legal basics), #4
    
- Pre-arrival planners → #1, #2, #3
    

### 1.4 Core Value Proposition (as measurable outcomes)

Value Props (numbered for traceability):

- VALUE_PROP #1: Users can complete structured guides and track progress (replaces random threads)
    
- VALUE_PROP #2: Users get safer next steps for visas/housing (clear escalation to experts)
    
- VALUE_PROP #3: Users find community via events + forum + groups to reduce isolation
    
- VALUE_PROP #4: Users can use the app in EN/KR across critical flows
    

### 1.5 Platforms

- Mobile (iOS/Android) via React Native
    
- Web: landing page only post-MVP; full responsive web app later
    

DECISION: Phase 1 ships on iOS + Android only; web is marketing/SEO only.

### 1.6 Business Model (MVP)

Freemium + subscription + referral fees:

- Free: most survival guides, directory, events, forum; job board read-only (usage limits possible)
    
- Pro: promo $1 for 3 months, then $8/mo or $48/yr
    
- Legal/expert referral fees per consultation request
    

ASSUMPTION: Phase 1 includes **pricing + upsell tracking**; live payments can launch at Public MVP (matches milestones). Rationale: reduces build risk while still validating interest. (Conflicts with V3 “payments fully in MVP” assumption .)

OPEN QUESTION: Do you want live subscriptions in Phase 1 or at Public Launch? (Owner: Founder/Product. Why: architecture + QA + policy requirements differ.)

### 1.7 Phase 1 MVP Definition

DECISION: The smallest coherent slice is: **Onboarding → complete 1 guide → save progress → find related help via search**, plus basic community + events for retention.  
Traceability: (Maps to: CORE_PROBLEM #1/#2/#3; VALUE_PROP #1/#4; PRIMARY_TASK)

Phase 1 MUST [P0] (kept tight; 10 items max):

1. EN/KR UI + language toggle
    
2. Auth + onboarding personalization (visa context, city, interests; plus food prefs)
    
3. Guides: Visa + Housing + Survival essentials; progress tracking
    
4. Home dashboard: “continue guide”, quick links (minimal personalization)
    
5. Global Search v0 (Guides + Food + Events + Forum routing)
    
6. Forum: post/comment + report + basic moderation
    
7. Events list + event detail + save/RSVP
    
8. Directory v0 (Food-only): Food preference search + restaurant detail + save/share/report
    
9. Legal Help (minimal): info + “request consultation” form + disclaimers (no legal advice)
    
10. Internal Admin CMS v0: manage guides/events/forum moderation queues (minimal)
    

Non-goals (hard boundaries, Phase 1):

- Buddy matching, contract upload AI, employer portal, real-time chat, complex billing back-office, expansion beyond Korea
    

**End-of-section summary**

- Known (FACTS): Phase 1 P0 list + “guide completion” MVP definition exist in V3.
    
- Assumptions: payments can be deferred; legal help is “request form” not full marketplace.
    
- Open Questions: payment timing; exact onboarding fields; content governance workflow.
    

---

## 2. Goals and Non-Goals

### 2.1 Product Goals (MUST do)

Each goal includes Why + Measure.

1. Reduce costly mistakes in visas/housing
    

- Why: high-stress, high-cost outcomes
    
- Measure: ASSUMPTION range: 40–70% of new users complete ≥1 guide within 7 days (validate via analytics; V3 suggests 60%).
    

2. Become the default reference for “how to live in Korea”
    

- Why: reference habit drives retention
    
- Measure: ASSUMPTION: WAU/MAU 25–45% early; validate after 4–8 weeks. (V3 listed 40% target but that’s not yet validated.)
    

3. Build a safer community layer (without chaos)
    

- Why: belonging + retention driver
    
- Measure: ASSUMPTION: 100–500 monthly posts/comments by month 2 depending on seed strategy (V3 listed 300).
    

4. Validate willingness to pay
    

- Why: prove Pro + referrals can fund growth
    
- Measure: track pricing page views + upsell taps; if payments not live, track “join Pro waitlist / notify me” conversion. (ASSUMPTION; depends on payment scope.)
    

5. Deliver polished bilingual UX
    

- Why: core promise for foreigners
    
- Measure: translation-related support tickets <5% (V3)
    

### 2.1.1 MVP PRD Success Metric Alignment

DECISION: Primary activation metric = **Guide Activation Rate (7-day)**

- Definition: % of new users who complete onboarding and finish ≥1 guide within 7 days  
    Secondary metrics:
    
- SHOULD [P1] 30-day guide completion rate (longitudinal)
    
- SHOULD [P1] Forum first-post rate within 14 days (ASSUMPTION)  
    Guardrails:
    
- SHOULD [P1] Report rate per 1k forum views (abuse signal) (ASSUMPTION)
    
- SHOULD [P1] Crash-free sessions % (ASSUMPTION)
    

### 2.2 Non-Goals / Out-of-Scope (Phase 1)

- Buddy matching + mentoring system
    
- AI contract upload + scoring
    
- Employer portal
    
- Advanced dispute workflows/evidence vault
    
- Complex billing back-office
    
- Multi-country expansion
    
- Real-time chat/DMs
    

### 2.3 Target Users

Primary segments (Phase 1):

- New Arrivers (students/teachers/workers)
    
- Working Professionals/Teachers
    
- Long-term Foreigners
    
- Pre-arrival planners (secondary within Phase 1, content-heavy)
    

### 2.4 Core Features & Key Capabilities

|Feature/Module|What it Does|Who it Serves|Value Delivered|Priority|Notes/Dependencies|
|---|---|---|---|---|---|
|Auth + Onboarding|account + context setup|all|personalization|MUST [P0]|auth preference TBD|
|Guides Hub|visa/housing/survival guides|all|reduce mistakes|MUST [P0]|requires CMS|
|Home Dashboard|continue guide + shortcuts|all|habit building|MUST [P0]|minimal personalization|
|Global Search v0|search + intent routing|all|faster answers|MUST [P0]|indexing strategy|
|Directory v0 (Food)|dietary-aware nearby food|all (esp newcomers)|daily utility|MUST [P0]|provider TBD|
|Events|list/save/RSVP|isolated users|connection|MUST [P0]|manual event entry|
|Forum + Moderation|Q&A + reporting|all|peer help|MUST [P0]|abuse controls|
|Legal Help (minimal)|info + consult request|high-stakes users|safer escalation|MUST [P0]|strong disclaimers|
|Monetization surfaces|pricing/upsell tracking|business|validate pay|SHOULD [P1]|payments timing TBD|
|Job Board (read-only)|curated jobs|workers|safer discovery|NICE-TO-HAVE [P2]|V3 pushes later|

### 2.4.1 Phase 1 Scope Tags

- MUST [P0]: onboarding, guides+progress, home, search v0, forum+moderation, events, food directory v0, legal request, admin CMS v0
    
- SHOULD [P1]: notifications basics, pro upsell surfaces, groups (external links), visa assistant “initial version” (if feasible)
    
- NICE-TO-HAVE [P2]: job board, advanced search ranking, deeper personalization
    

**End-of-section summary**

- Known (FACTS): goals + non-goals are stated in V3.
    
- Assumptions: early-stage metric ranges; payment scope.
    
- Open Questions: auth method, food data provider, support model.
    

---

## 3. User Authentication & Profile Management

### 3.1 Authentication Flows

ASSUMPTION: Start with **email + password** for simplicity; add Apple/Google later if needed.  
OPEN QUESTION: Confirm preferred method (email/phone/SSO). (Owner: Product. Why: impacts onboarding and fraud.)

#### 3.1.1 Sign Up

MUST [P0]

- Email validation + password rules (min length; avoid overly strict rules)
    
- Error states: email already used, weak password, network failure
    
- EN/KR copy for all errors (Maps to: VALUE_PROP #4)
    

#### 3.1.2 Login

MUST [P0]

- Email + password
    
- Rate limit failed attempts (see Section 9)
    

#### 3.1.3 Password Reset / Recovery

MUST [P0]

- Email-based reset link
    
- Failure: expired token, already used token, email delivery failure (show “try again”)
    

#### 3.1.4 Session Management

MUST [P0]

- Token expiry + refresh
    
- Manual logout  
    SHOULD [P1]
    
- “Log out of all devices” security action
    

### 3.2 Profile Management

#### 3.2.1 Profile Fields

MUST [P0] (minimum viable):

- Display name (can be pseudonymous)
    
- Preferred language (EN/KR)
    
- City / district (manual)
    
- Visa context (high-level category; not legal advice)
    
- Interests (events/forum personalization)
    
- Food preferences: dietary preferences, allergies, dislikes, budget, distance willingness, consent
    

ASSUMPTION: Do **not** require legal-name identity for MVP.

#### 3.2.2 Editable vs Non-editable

- Editable: display name, city/district, interests, food prefs, notification prefs
    
- Non-editable: account email (Phase 1)  
    SHOULD [P1]
    
- Change email flow (requires re-verification)
    

#### 3.2.3 Profile Update Flow

MUST [P0]

- Save success toast
    
- Save failure with retry
    

#### 3.2.4 Account Deletion & Deactivation

MUST [P0]

- Deactivate account (login disabled immediately)
    
- Delete account request (soft-delete then purge after ASSUMPTION 14–30 days; confirm with your backend limits)  
    OPEN QUESTION: retention/purge window (Owner: Legal/Product; Why: compliance + support)
    

### 3.3 Access Levels / Roles (RBAC)

MUST [P0] roles:

- User
    
- Moderator (content moderation)
    
- Admin (full control)
    

Permissions matrix (high-level):

- User: create/edit own posts, report content, RSVP events, save restaurants
    
- Moderator: view reports queue, hide/remove posts, mute users, view audit logs (limited)
    
- Admin: manage guides/events content in CMS, manage moderators, manage partner “experts”, export reports
    

### 3.4 Privacy + Consent (relevant)

MUST [P0]

- Location permission request **only when needed** for food search
    
- Food consent captured during onboarding (store consent flag)
    
- Analytics opt-out (ASSUMPTION: provide toggle in Settings)
    

### 3.x MVP Learning Constraint

DECISION: App content browsing requires login for Phase 1 (to measure activation accurately).  
ASSUMPTION alternative: allow guide preview without login to reduce friction (would change analytics + content scraping risk).  
OPEN QUESTION: Do you want “browse without login” for marketing conversion?

**End-of-section summary**

- Known (FACTS): onboarding includes food prefs; location fallback manual city/district exists.
    
- Assumptions: email/password start; deletion purge window.
    
- Open Questions: auth preference, browse-without-login, retention window.
    

---

## 4. User Stories & Scenarios

### Personas (normalized from your segments)

- Persona A: **New Arriver Student/Teacher** (high anxiety, needs checklists, friends)
    
- Persona B: **Working Professional** (time-poor, wants trusted shortcuts + expert escalation)
    
- Persona C: **Long-term Resident** (advanced topics, stability, family considerations)
    

### JTBD (converted from CORE_PROBLEMS)

- JTBD #1: When I have a Korea life problem, I want a single trusted next step so I don’t waste hours searching. (CORE_PROBLEM #1)
    
- JTBD #2: When stakes are high (visa/housing), I want safe guidance and escalation so I don’t make a costly mistake. (CORE_PROBLEM #2)
    
- JTBD #3: When info is in Korean or unclear, I want it explained simply in my language. (CORE_PROBLEM #3)
    
- JTBD #4: When I feel isolated, I want a safe way to connect with people and events without chaos. (CORE_PROBLEM #4)
    

---

### Module: Guides (Hero flow for MVP activation)

User stories:

- MUST [P0] (Persona A) As a new arrival, I can select “Visa essentials” and complete a checklist so I know what to do next. (Maps to: #1/#2/#3; VALUE_PROP #1)
    
- MUST [P0] (Persona B) As a professional, I can search “ARC renewal” and immediately land on the right guide section.
    
- SHOULD [P1] As a user, I can save a guide section and come back to it later.
    

Edge cases:

- Permissions: offline mode, content not loaded
    
- Empty: no guides for a niche case (show “request coverage”)
    
- Partial: user completed 2/10 steps, switches language, progress preserved
    
- Cancellation: user exits mid-guide, state saved
    

Failure handling:

- Network failure: show cached last-opened guide if available; otherwise show retry + “check later” copy
    
- CMS publish error: hide unpublished content from users; show safe fallback
    

Scenario walkthroughs (3):

1. New user → onboarding → “First 7 days in Korea” guide → completes steps → sees “Next suggested guide”
    
2. Existing user → search “housing deposit” → opens guide → bookmarks section → share to friend
    
3. User offline in subway → opens previously viewed guide → reads cached content → progress syncs when online
    

Acceptance criteria (samples):

- Given user completes a guide step, when they return later, then step remains checked.
    
- Given user changes language, when they reopen the guide, then UI and guide chrome are localized (content may vary by language availability; see Assumptions).
    

---

### Module: Forum + Moderation

User stories:

- MUST [P0] (Persona A) I can ask a question in the right category and get replies.
    
- MUST [P0] (Persona B) I can report spam/scams and feel safe.
    
- MUST [P0] (Moderator) I can review reports and remove content quickly.
    

Edge cases:

- Harassment, scams, misinformation, doxxing attempts
    
- Duplicate posts, wrong category
    
- Banned user attempts re-registration (device/email heuristics)
    

Failure handling:

- Post create fails → keep draft locally + retry
    
- Moderation action fails → show error + do not change UI state
    

Scenario walkthroughs (3):

1. User posts “ARC appointment question” → gets replies → marks best answer (ASSUMPTION feature, could be P1)
    
2. User sees suspicious job scam → reports → gets confirmation + safety resources
    
3. Moderator sees report queue → removes post → user receives a reason + appeal path (minimal)
    

---

### Module: Events

User stories:

- MUST [P0] I can browse events near my city and RSVP/save.
    
- SHOULD [P1] I can filter by category (language exchange, sports, job networking).
    

Edge cases:

- Event canceled (show cancel badge; notify RSVPed users)
    
- Duplicate events, outdated events
    

Failure handling:

- RSVP fails → show retry; do not confirm RSVP locally until success
    

---

### Module: Food Preference Search (HERO FEATURE)

This is the most detailed spec and includes acceptance criteria already in V3.  
(Full spec is in the dedicated Hero Feature block below.)

---

### Module: Legal Help (minimal)

User stories:

- MUST [P0] As a user with a serious issue, I can request a consultation with a verified expert (without receiving legal advice in-app).
    
- MUST [P0] As admin, I can manage the expert list and intake routing.
    

Safety constraints:

- MUST [P0] Clear disclaimer: “Informational only. For your situation, talk to a verified expert.” (Matches brand “Honest Limits”.)
    

**End-of-section summary**

- Known (FACTS): Forum + events + food flow exist in V3.
    
- Assumptions: best answer, filters, some caching.
    
- Open Questions: moderation staffing, what “verified expert” means operationally.
    

---

## 5. Wireframe Descriptions (Suggested UI Layouts)

Tone note (global): calm, clear, supportive, direct.

### 5.1 Auth

**Login screen**

- Purpose: sign in
    
- Layout: logo → email → password → primary CTA “Log in” → links “Create account”, “Forgot password”
    
- States: loading spinner on CTA; inline errors; offline banner
    

**Sign up screen**

- Layout: email/password, confirm password, checkbox “I agree…”
    
- Copy notes: simple, no legal-sounding walls of text; link out to terms
    

### 5.2 Onboarding (first run)

- Purpose: personalize the experience and capture Food + location fallback.
    
- Layout (stepper):
    
    1. Language select (EN/KR)
        
    2. “What best describes you?” (visa context buckets)
        
    3. City/district (manual; optional location request later)
        
    4. Interests (events/forum personalization)
        
    5. Food preferences (dietary, allergies, dislikes, budget, distance) + consent
        
- States: skip (where safe), validation, back
    

### 5.3 Home Dashboard

- Top: greeting + quick language toggle
    
- Cards:
    
    - Continue your guide (progress bar)
        
    - “What do you want to eat?” entry point to Food Search
        
    - Upcoming saved events
        
    - Forum highlights (1–2 posts)
        
- States: empty (new user), loading, offline
    

### 5.4 Guides Hub

- Tabs: Survival / Visa / Housing
    
- List: cards with “time to complete”, “last updated” (ASSUMPTION, only if you track it)
    
- Detail: steps checklist + “Save” + “Share”
    
- Permission denied: none (content is safe)
    

### 5.5 Global Search v0

- Entry points: Home top search bar, Guides tab search, Explore tab
    
- Scope: Guides + Forum + Events + Food (route food intent to directory)  
    ASSUMPTION: “intent routing” rule: if query contains food terms or user taps “Food” filter, show Food results first.
    

### 5.6 Food Search

- List view results; each card shows: name, distance, open/closed if supported, dietary badges (Halal/Vegetarian/Unknown), allergy warning badge where needed
    
- Filters drawer: radius, budget, dietary toggles, “strict mode” (if allergies) (ASSUMPTION)
    
- Location states:
    
    - Permission prompt only on first use
        
    - If denied: manual city/district + banner “Results approximate”
        
- Error/empty: show “Expand radius” + “Relax constraints”
    

### 5.7 Events

- List: date chips, categories, location
    
- Event detail: description, map link, RSVP, save
    
- Empty: “No events in your area yet” + “Suggest an event” (ASSUMPTION)
    

### 5.8 Forum

- Categories, search, compose post
    
- Post detail: replies, report, share
    
- Moderation: report reasons (scam, harassment, misinformation, other)
    

### 5.9 Profile/Settings

- Profile: editable fields + food prefs
    
- Settings: language, notifications, privacy (analytics opt-out), account delete/deactivate
    

### 5.10 Admin / Moderation (internal)

- CMS: manage guides (draft/publish), events, experts list
    
- Moderation: report queue, user actions (mute/ban), content removal reasons
    
- Audit log view (admin actions)
    

**End-of-section summary**

- Known (FACTS): food permission + manual fallback + states are defined.
    
- Assumptions: “Explore tab”, strict mode, event suggestions.
    
- Open Questions: navigation model (tabs vs tabs+Explore), admin tooling approach.
    

---

## 6. Scalability & Performance

### 6.1 Targets (ASSUMPTIONS unless already specified)

- Food search p95 time-to-results ≤ 2.5s (measured)
    
- ASSUMPTION: app cold start p95 2–5s (device-dependent)
    
- ASSUMPTION: API p95 300–900ms for core reads (guides/events/forum)
    

### 6.2 Reliability

ASSUMPTION: 99.5% monthly availability for MVP backend (validate based on chosen stack).

- Retry strategy: exponential backoff for read requests; do not retry writes more than once without user action.
    

### 6.3 Handling Peaks + graceful degradation

- MUST [P0] Read-only mode for guides if forum/write services degraded
    
- SHOULD [P1] Cache: last opened guides + last food results (short TTL)
    
- MUST [P0] Rate limit posting/reporting endpoints
    

**End-of-section summary**

- Known (FACTS): Food p95 target exists.
    
- Assumptions: generic app/API targets.
    
- Open Questions: expected MAU at launch; provider rate limits.
    

---

## 7. Security & Compliance (High-Level)

MUST [P0] principles

- Least privilege (separate admin roles)
    
- Data minimization (no continuous location history)
    
- Secure defaults (private-by-default profile)
    

### Module-specific safety constraints

- Immigration/legal content: MUST [P0] “informational only” disclaimers + escalation to experts (no promises).
    
- Forum: MUST [P0] reporting + moderation; remove doxxing/scam content quickly (process in Section 9)
    
- Food allergies: MUST [P0] “data may be incomplete” warning when metadata unknown
    

Incident response basics (MUST [P0])

- Detect: error monitoring + abuse spikes
    
- Triage: on-call owner (ASSUMPTION: Founder)
    
- Communicate: in-app banner + email if severe (ASSUMPTION)
    

**End-of-section summary**

- Known (FACTS): “Honest limits” + warnings + trust-first posture exists.
    
- Assumptions: IR ownership and comms channels.
    
- Open Questions: legal review plan; response SLAs.
    

---

## 8. KYC & Regulatory Compliance (Conceptual)

DECISION: No KYC in Phase 1. Rationale: Girugi is not a financial account product; subscriptions/fees are for app access or referrals.  
ASSUMPTION: Payment processor (if used) handles card verification and required steps.

OPEN QUESTION: If you charge referral fees for expert consultations, do any jurisdictions require specific disclosures or invoicing rules? (Owner: Legal/Founder; Why: risk.)

**End-of-section summary**

- Known (FACTS): monetization includes subscription + referral fees.
    
- Assumptions: no KYC; processor handles payments compliance.
    
- Open Questions: disclosures/invoicing needs.
    

---

## 9. Fraud Prevention / Abuse Prevention

Threats (conceptual):

- Forum spam/scams, harassment, misinformation
    
- Fake “experts” impersonation
    
- Food data abuse (fake listings if UGC is allowed later)
    

Controls:

- MUST [P0] Rate limits: login attempts, post creation, report creation
    
- MUST [P0] Reporting flows with categories + free-text context
    
- MUST [P0] Moderator queue + ability to ban/mute
    
- SHOULD [P1] Device/IP heuristics for repeat abusers (keep privacy-friendly)
    

User-facing protections:

- MUST [P0] “Report” on posts and restaurant detail
    
- SHOULD [P1] “Safety tips” pinned post per category
    

Moderation basics:

- MUST [P0] Public community rules (aligned to “Community Care”).
    
- MUST [P0] Minimum turnaround: ASSUMPTION 24–72 hours for reports (depends on staffing)
    

**End-of-section summary**

- Known (FACTS): moderation is part of MVP scope.
    
- Assumptions: report SLA; heuristics.
    
- Open Questions: moderation staffing, escalation process for severe cases.
    

---

## 10. Logging and Audit

What to log (MUST [P0])

- Auth events (login success/fail), password resets
    
- Content changes (guide publish/unpublish)
    
- Moderation actions (remove post, ban user, reason)
    
- Payment events if payments are live (provider tokens only)
    

What NOT to log (MUST [P0])

- Passwords, full card data
    
- Full location history (explicitly not stored)
    
- Sensitive free-text from legal requests beyond what’s needed (see Section 16)
    

Retention  
ASSUMPTION: keep audit logs 90–180 days for MVP; extend later if needed.

**End-of-section summary**

- Known (FACTS): data minimization stance for location is stated.
    
- Assumptions: retention windows.
    
- Open Questions: exact retention policy; legal request data handling.
    

---

## 11. Secure Coding Practices

MUST [P0]

- Input validation + output encoding for UGC
    
- Safe error messages (no stack traces in client)
    
- Dependency vulnerability scanning (automated)
    
- Secret scanning for repo
    

SHOULD [P1]

- SAST/DAST in CI (tooling depends on stack)
    
- Security checklist for releases (permissions, data logging review)
    

**End-of-section summary**

- Known (FACTS): none explicitly in V3.
    
- Assumptions: standard OWASP-aligned practices.
    
- Open Questions: tooling choices; release gates.
    

---

## 12. Compliance & Certification (Conceptual)

DECISION: No SOC2/ISO/PCI certification claims at MVP.  
ASSUMPTION: If payments go live, rely on payment provider for PCI scope minimization (tokenized payments).

**End-of-section summary**

- Known (FACTS): payments are planned; timing varies by milestone.
    
- Assumptions: provider reduces PCI scope.
    
- Open Questions: whether you need vendor/security questionnaires for partners.
    

---

## 13. External Services & Integrations

### 13.1 External Services (Likely)

ASSUMPTION list (confirm later):

- Analytics (mobile analytics SDK)
    
- Push notifications (Phase 1 may be minimal)
    
- Maps/Places provider for food results (provider TBD)
    

For each integration (template):

**Integration: Places/Restaurant Data Provider (TBD)**

- Purpose: return nearby restaurants + metadata for dietary/allergy tags (if available)
    
- Data sent: query text, coarse location (lat/lng) OR manual city/district
    
- Data received: place_id, name, coordinates, hours, rating count, tags/attributes (if supported)
    
- Auth method: ASSUMPTION API key server-side proxy
    
- Failure handling: cached last results; retry CTA
    
- Privacy: do not store continuous location history
    

**Integration: Payment Provider (if live)**

- Purpose: subscriptions and/or referral fee payments
    
- Data: user_id, plan_id, receipt tokens
    
- Failure: show “payment failed” with retry; never grant Pro until provider confirms
    

### 13.2 Future Integrations

- Visa assistant AI + escalation routing
    
- Job board ingestion
    
- Partner portals (universities/employers) (out of scope)
    

### 13.3 Scalability of Integrations

- MUST [P0] Provider rate limit handling: backoff, cache, and clear user messaging
    
- SHOULD [P1] Queue non-urgent sync jobs
    

**End-of-section summary**

- Known (FACTS): food feature requires provider; failure behaviors defined.
    
- Assumptions: specific vendors not chosen.
    
- Open Questions: provider selection; payment provider choice.
    

---

## 14. Analytics

### 14.1 Key Metrics

- Acquisition: installs, onboarding start/completion
    
- Activation: guide completion within 7 days
    
- Engagement: weekly active days, forum views/posts, event RSVPs
    
- Monetization: pricing page views, upsell taps, subscription start (if live)
    
- Trust/Safety: report volume, moderator resolution time
    

### 14.2 Event Naming & Properties (examples)

MUST [P0] core events (sample set):

- `onboarding_started` {lang, entry_point}
    
- `onboarding_completed` {visa_bucket, city_set=true/false}
    
- `guide_opened` {guide_id, category, lang}
    
- `guide_step_completed` {guide_id, step_id}
    
- `guide_completed` {guide_id, time_to_complete_sec}
    
- `search_submitted` {query_len, scope_selected, lang}
    
- `forum_post_created` {category_id}
    
- `content_reported` {content_type, reason}
    
- `event_rsvp` {event_id, status}
    

Food-specific events (already referenced):

- `food_search_opened`, `food_search_submitted`, `food_results_loaded`
    
- `restaurant_card_clicked`, `restaurant_detail_viewed`
    
- `dietary_filter_changed`
    

### 14.3 Privacy in Analytics

MUST [P0]

- Do not log raw post content
    
- Do not log exact addresses
    
- Do not log full legal intake details
    
- Log coarse location only as “manual city/district” flag or rounded geo bucket (ASSUMPTION)
    

**End-of-section summary**

- Known (FACTS): food events are specified.
    
- Assumptions: broader event taxonomy.
    
- Open Questions: analytics vendor; opt-out requirements.
    

---

## 15. Testing and CI/CD

MUST [P0]

- Unit tests for core business logic (filtering, permissions gating)
    
- Integration tests for auth, guide progress sync, forum posting
    
- E2E smoke tests: onboarding → guide complete → food search → forum post → RSVP
    

SHOULD [P1]

- Security tests for UGC (basic injection checks)
    
- Performance smoke: food search time-to-results monitoring
    

CI/CD  
ASSUMPTION: staged rollout (internal → beta → public) with rollback capability, feature flags for Pro/payments.

**End-of-section summary**

- Known (FACTS): none explicit.
    
- Assumptions: standard pipeline and test layers.
    
- Open Questions: hosting/deploy method; who owns QA.
    

---

## 16. Data Requirements, Usage, Storage & Retention

### 16.1 Data table (MVP)

|Data Type|Examples|Purpose|Mandatory?|PII?|Retention|Deletion method|
|---|---|---|---|---|---|---|
|Account|email, hashed password|login|MUST [P0]|Yes|while account active|delete on request|
|Profile|display name, language, city|personalization|MUST [P0]|Mixed|while active|delete on request|
|Visa context|visa bucket|guide routing|MUST [P0]|Sensitive-ish|while active|delete on request|
|Food prefs|dietary, allergies, budget|food filtering|MUST [P0]|Sensitive (health-adjacent)|while active|delete/edit anytime|
|Location (ephemeral)|current lat/lng at search time|nearby results|MUST [P0]|Sensitive|not stored as history|not retained|
|Manual area|last city/district|convenience|SHOULD [P1]|Low|while active|clear in settings|
|Guide progress|completed steps|user progress|MUST [P0]|No|while active|delete on request|
|Forum content|posts/comments|community|MUST [P0]|Potential|while active|delete/soft-delete + mod removal|
|Reports|report reason, content_id|safety|MUST [P0]|Potential|ASSUMPTION 180 days|purge schedule|
|Legal intake|issue category + contact|escalation|MUST [P0]|Yes|ASSUMPTION 180 days|purge schedule + export if requested|

### 16.2 Storage architecture (conceptual)

ASSUMPTION:

- Separate tables/collections for content (guides/events), user data (profile/progress), UGC (forum), and moderation (reports/audit).
    
- Use server-side proxy for external API keys (places provider).
    

### 16.3 Data minimization notes

- Do not store continuous location history
    
- Don’t collect passport numbers/ARC numbers at MVP (ASSUMPTION)
    

**End-of-section summary**

- Known (FACTS): food privacy constraint is explicit.
    
- Assumptions: retention windows, data model.
    
- Open Questions: data residency; legal review for sensitive data (allergies).
    

---

## 17. Milestones & Deliverables

DECISION: Keep your milestone shape but remove conflicts by clearly stating what is “internal/beta/public” and what is “Phase 1 scope.”

### Milestone 1 – Foundations & Internal Alpha

Scope (MUST [P0])

- Auth + onboarding
    
- EN/KR localization framework
    
- Basic Guides Hub (Survival, Visa, Housing)
    
- Home dashboard (static/light personalization)
    
- Basic analytics instrumentation
    
- Internal admin CMS for guides
    
- Food Directory v0 (search/results/detail/report)
    
- Global Search v0 (guides + route food intent)
    

Deliverables

- Working mobile app for team testing
    
- Seed content for key guides
    

### Milestone 2 – MVP Beta

Scope (SHOULD [P1])

- Community forum (basic)
    
- Events calendar (manual entry + RSVP)
    
- Groups with external chat links
    
- Visa Center & AI chatbot (initial)
    
- Legal help hub + consultation request form (minimal payments)
    
- Basic notifications
    

Deliverables

- Beta distribution to 50–200 users
    
- Feedback loop + instrumentation review
    

### Milestone 3 – Public MVP Launch

Scope

- Hardened forum & moderation tools
    
- Job board (admin-curated)
    
- Pro paywall + live payments
    
- Legal referral fee payments
    
- Performance optimization & bug fixing
    

Deliverables

- App store releases (iOS/Android)
    
- Support + moderation processes live
    

### Milestone 4 – v1.1 Enhancements

- Better search relevance & filters, more content coverage, early buddy-like features, richer analytics
    

**End-of-section summary**

- Known (FACTS): milestones and scopes exist in V3.
    
- Assumptions: Beta ops plan, QA ownership.
    
- Open Questions: target launch date, staffing for moderation/support.
    

---

# Food Preference Search & Nearby Restaurant Recommendations (Hero Feature) Spec

(Phase 1 / MVP)

## A. User flows (Phase 1)

MUST [P0]

1. Onboarding collects dietary preferences, allergies, dislikes, budget, distance willingness, and consent.
    
2. User taps “What do you want to eat?” from Home/Explore.
    
3. Location permission:
    

- If granted: use current location
    
- If denied: manual city/district selection
    

4. Results returned in-app (list view).
    
5. Restaurant detail with actions: directions/call/save/share/report.
    

## B. Filtering and ranking logic

Hard filters (MUST [P0])

- Radius within user’s allowed max
    
- Dietary preference filters (Halal behavior when supported)
    
- Allergy exclusions only when provider indicates reliable signals; otherwise show warning + “Unknown” metadata
    

Ranking signals (SHOULD [P1])

- Query relevance, preference match score, proximity, rating/review count, open now, penalize Unknown for high-severity allergies/strict mode
    

OPEN QUESTION: What data fields does your chosen provider reliably support for halal/allergens? (Owner: Eng/Product. Why: determines safe filtering.)

## C. Edge cases (MUST [P0])

- No results: “Expand radius” + “Relax constraints” list
    
- Conflicting input vs prefs: prompt to keep or relax
    
- Missing metadata: Unknown badges + disclaimers
    
- Location disabled: manual selection + “Results approximate”
    
- Provider down: cached results if available; otherwise retry CTA
    

## D. Acceptance Criteria (Given/When/Then)

(Keeping your V3 items + adding a few “wiring” ones as ASSUMPTIONS)

MUST [P0] (from V3)

1. Given onboarding completed, when Profile opens, then dietary prefs/allergies/dislikes/budget/distance are visible + editable.
    
2. Given app is in Korean, when Food Search opens, then labels/filters/warnings/empty states are in Korean.
    
3. Given GPS granted, when search submits, results use current location within default radius.
    
4. Given GPS denied, when search submits, app requests manual city/district + shows “Results approximate.”
    
5. Given Halal enabled, when results load, non-halal results are excluded when halal tagging is available.
    
6. Given high-severity allergy and restaurant flagged “contains allergen”, then restaurant excluded.
    
7. Given allergen metadata missing, then show allergy warning badge + disclaimer.
    
8. Given halal/dietary metadata missing, restaurant shows “Unknown” badge.
    
9. Given query conflicts with Halal, app prompts keep Halal or relax for this search.
    
10. Given no results, UI shows “Expand radius” + “Relax constraints” with relaxable constraints.
    
11. Given user submits food search, events fire: food_search_opened/submitted/results_loaded with required props.
    
12. Given normal network conditions, p95 time-to-results ≤ 2.5 seconds.
    
13. Given restaurant card tapped, then restaurant_card_clicked + restaurant_detail_viewed fire with place_id and rank_position.
    
14. Given dietary filter changed, results refresh + dietary_filter_changed fires.
    

Additional MUST [P0] (ASSUMPTIONS to complete wiring)  
15) Given provider is unavailable, when user searches, then app shows cached last results OR a retry screen with clear message.  
16) Given user selects manual city/district, when they reopen Food Search, then that area is prefilled (without storing history). (Maps to privacy note.)

## E. Instrumentation (food-specific)

- Already listed in Section 14 plus p95 monitoring
    

## F. Safety + abuse considerations

MUST [P0]

- Allergy disclaimers when “Unknown”
    
- Report a restaurant entry (to flag wrong info)
    
- Do not store continuous location history
    

---

# FINAL DELIVERABLES

## 1) Change Log (what was added/decided/assumed)

DECISION (new in V4)

- Phase 1 “smallest coherent slice” anchored on onboarding → guide completion → search routing (keeps V3 intent).
    
- Clarified roles/RBAC and admin/moderation surfaces as explicit MVP needs.
    

ASSUMPTIONS (explicitly labeled to reduce hallucination)

- Email/password auth to start (pending your choice).
    
- Payment timing: defer live payments to Public Launch milestone (to resolve V3 contradiction with milestones).
    
- Retention windows for audit logs and reports (must be confirmed).
    
- Performance targets beyond food search are ranges to validate.
    

OPEN QUESTIONS (captured as blockers below)

- Food data provider + metadata reliability
    
- Payment scope timing
    
- Constraints: timeline/team/budget
    
- Moderation + support model
    

## 2) Phase 1 (MVP) P0 Checklist (ship-blocking)

- MUST [P0] EN/KR localization across all critical flows
    
- MUST [P0] Onboarding collects visa context, city/district, interests, food prefs + consent
    
- MUST [P0] Guides hub + progress tracking, including offline-safe behavior
    
- MUST [P0] Global Search v0 with routing to guides/food/events/forum
    
- MUST [P0] Food search flow meets acceptance criteria incl. p95 ≤ 2.5s
    
- MUST [P0] Forum posting + reporting + moderation queue
    
- MUST [P0] Events list + RSVP/save
    
- MUST [P0] Legal help intake form + “informational only” disclaimers (no legal advice)
    
- MUST [P0] Admin CMS v0 for guides/events + audit logging for admin/mod actions
    
- MUST [P0] Privacy: no continuous location history stored
    

## 3) Open Questions (BLOCKERS ONLY; include owner suggestion)

1. OPEN QUESTION: Confirm PRIMARY_TASK definition (guide completion only vs guide + food as co-primary).
    

- Owner: Founder/Product
    
- Why it matters: dictates MVP success metrics and what gets polished first.
    

2. OPEN QUESTION: Payment scope timing (Phase 1 vs Public Launch).
    

- Owner: Founder/Product
    
- Why: affects architecture, QA, app store review risk, support load.
    

3. OPEN QUESTION: Food data provider choice + what metadata is truly reliable (halal/allergens).
    

- Owner: Product/Engineering
    
- Why: impacts safety filtering rules and disclaimers.
    

4. OPEN QUESTION: Hard constraints (timeline/budget/team).
    

- Owner: Founder
    
- Why: determines what “Phase 1” realistically includes.
    

5. OPEN QUESTION: Moderation/support operating model (who responds, SLA, escalation).
    

- Owner: Founder/Community
    
- Why: trust risk if reports go unanswered.
    

## 4) Risk Register

|Risk|Likelihood|Impact|Mitigation|Owner|Trigger/Signal|
|---|---|---|---|---|---|
|Wrong/unsafe food allergy metadata leads to harm|Med|High|Show “Unknown” warnings; exclude only on reliable signals; clear disclaimers|Product|Spike in reports/complaints|
|Forum scams/harassment damages trust|High|High|Reporting + active moderation + clear rules|Community|Report rate rises; bad reviews|
|Payment rollout causes app store issues/support load|Med|Med/High|Defer payments; staged rollout; feature flags|Product/Eng|Refund requests; failed payment spikes|
|Content becomes outdated and users stop trusting it|Med|High|CMS governance; “last reviewed” process (ASSUMPTION)|Content|User feedback: “outdated”|
|Over-scoped MVP slips timeline|High|High|Keep P0 tight; push P1 to beta/public|Founder|Milestones missed|

