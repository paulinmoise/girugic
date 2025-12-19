# Project Brief (Girugi App)

## What is the product?
Girugi is a multilingual “Korea Life Hub” app for foreigners living in (or moving to) Korea. It brings together:

* Step-by-step guides (Visa, Housing, Survival Essentials) with progress tracking
* Food Directory v0 (dietary/allergy-aware nearby restaurant search)
* Events (browse + save + RSVP)
* Community forum (Q&A with reporting + moderation)
* Legal Help (minimal) (info + “request consultation” form with strong disclaimers, no legal advice)

## Who is it for? (target audience, specific)

Primary users (Phase 1):
New Arrivers in Korea (students, teachers, workers)
Need clear checklists, safe next steps, and community
Working Professionals / Teachers already in Korea
Time-poor, want trusted shortcuts and fast answers
Long-term Foreigners
Need reliable references for advanced topics and stable community channels

Secondary:
4. Pre-arrival planners
Researching before moving, want structured guides and realistic expectations

## What’s the goal? (what should the user do?)

Primary goal (activation):
Complete onboarding → finish at least 1 guide within 7 days → save progress → use search to find related help

Secondary goals:
Use food search for daily utility (retention)
Save/RSVP events (connection)
Ask/answer in forum safely (community)
Escalate high-stakes issues via the Legal Help request form (trust + safety)

## App user flow (screens needed)

1) Onboarding (first-time)
Onboarding Start (educate what the app does + set expectations)
Language Select (EN/KR)
Visa Context Select
City/District input
Interests select
Food Preferences Setup (overview)
Dietary Preferences
Allergies
Dislikes
Budget & Distance
Food Consent
Onboarding Complete (confirmation + next step)

2) Launch + Auth
Splash / Loading
Sign Up / Login chooser
Sign Up (email + password)
Sign Up error state
Log In (email + password)
Log In error + rate limit state
Forgot Password (request reset)
Reset link sent / Check email

3) Home + Global navigation
Home Dashboard
Global Search v0 (query + scope chips)
Search Results: Guides
Search Results: Food
Search Results: Events
Search Results: Forum

4) Guides
Guides Hub (tabs: Survival / Visa / Housing)
Guide List (per category)
Guide Detail
Guide Steps Checklist
Save Guide (confirmation state)
Share Guide (share sheet)
Guide Completed
Suggest Next Guide

5) Food Directory v0
Food Search Entry
Location permission explainer
Manual City/District selection (fallback)
Results Approximate banner state
Restaurant Results list
Filters drawer (radius/budget/dietary/strict)
No results state (expand/relax)
Provider failure: cached results state
Provider failure: retry state
Restaurant Detail
Report Restaurant
Report submitted confirmation
Saved Restaurants (optional but helpful)

6) Events
Events List
Events Filters
No events state + Suggest an Event
Event Detail
RSVP submit
RSVP confirmation
RSVP error + retry
Saved Events (optional but helpful)

7) Community Forum
Forum Home (categories + highlights)
Category list
Posts list (feed)
Post detail (thread)
Create post (category + title + body)
Post created confirmation
Post error + draft saved state
Reply composer
Reply posted state
Reply error + retry
Report post (reasons)
Report confirmation + safety tips

8) Profile & Settings
Profile & Settings home
Edit Profile
Edit Food Preferences
Change Language (toggle)
Notification Settings
Privacy Settings (analytics opt-out)
Account Settings
Change Email
Change Password
Deactivate Account (confirm)
Delete Account (confirm + soft delete notice)
Logout

9) Legal Help
Legal Help Hub (clear disclaimers)
Legal Resources (info list)
Consultation Request Form
Submit request
Confirmation
Error + retry

10) Admin / Moderator (internal tool)
Admin/Moderator Login
Admin Dashboard
CMS: Manage Guides (list)
Create/Edit Guide
Publish/Unpublish confirmation
CMS: Manage Events (list)
Create/Edit Event
Cancel Event + notify RSVPs
Moderation Queue (reports list)
Report Detail + actions (remove/mute/ban/dismiss with reason)
Audit Logs

Tech Stack (simple, buildable, scalable enough for MVP)

Mobile App
React Native + Expo (fast to build, great for iOS/Android together)

Backend
Supabase (Auth + Database + Storage + Row-level security)
Handles login, data, moderation tables, guide progress, saved items

Admin Dashboard
Next.js (web app) for internal CMS + moderation queue
Connects to Supabase with Admin permissions

Search
Start simple: Supabase Postgres full-text search for Guides/Events/Forum
Later (if needed): Algolia / Typesense / Meilisearch

Maps + Restaurant Data
A “Places provider” (Google Places, Naver or Kakao ) behind a server-side proxy (so your API key is protected)

Analytics
PostHog or Amplitude (basic events: onboarding, guide completion, food searches, reports)

Notifications (optional early)
Expo Push Notifications (event reminders, reply notifications)

Payments (if/when you turn it on)
Stripe, Superwall, RevenueCat (subscriptions + receipts)

Hosting
Supabase hosts backend
Vercel hosts the admin dashboard + any lightweight API proxy endpoints.
