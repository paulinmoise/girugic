# STYLE_GUIDE.md

Girugi App — **Mobile Design System Contract** (React Native + Expo)
Audience: **Designers, Engineers, Cursor/AI codegen**
Scope: **All consumer app screens + internal admin (if built in RN/web later)**
Status: **Source of truth** — any UI shipped must comply.

---

## Rule Legend

* ✅ **HARD RULE**: must always be followed (non-negotiable).
* ⚠️ **SOFT GUIDELINE**: preferred; may deviate with explicit justification + review.
* 🧩 **DEFAULT**: what to do when a case is missing or ambiguous.

---

## 1. Design Philosophy

### Core values

* **Clarity > cleverness**: users should understand next steps immediately.
* **Trust & safety**: the UI must feel reliable for high-stakes topics (visa/housing/legal).
* **Soft structure**: rounded surfaces, pills, and sectioned cards reduce cognitive load.
* **Momentum**: progress and completion feedback should encourage follow-through.

### Emotional tone

* Calm, confident, welcoming, practical.
* Never chaotic, loud, or “gaming” the user.

### Optimize for

* ✅ **Readability** on small screens (one-column, strong hierarchy).
* ✅ **Consistency** across modules (Guides/Food/Events/Forum behave similarly).
* ✅ **Performance** (fast lists, light effects).
* ✅ **Accessibility** (contrast, touch targets, voiceover labels).

### Must never do

* ✅ Introduce non-token colors or “new grays”.
* ✅ Ship screens without empty/loading/error states for networked lists.
* ✅ Use color as the only state indicator (pair with text/icon).
* ✅ Create multiple competing primary actions on one screen.
* ✅ Use heavy shadows, neon glows, or decorative gradients behind text.

### Trade-offs

* ✅ **Performance over effects**: blur only where explicitly allowed.
* ⚠️ **Onboarding length** can be longer to educate/personalize, but each step must be simple and clearly progressive.

---

## 2. Brand & Product Identity

### Brand personality

* “Reliable local friend” + “practical guide” + “safety-first”.

### Voice & tone (UI copy)

* ✅ Short, direct, reassuring.
* ✅ Use verbs for CTAs: “Continue”, “Save”, “RSVP”, “Request consultation”.
* ✅ Safety language is explicit: “Informational only. Not legal advice.”
* ⚠️ Avoid idioms, sarcasm, slang.

### Expressiveness vs restraint

* ✅ Restraint by default: brand color accents, not brand “decoration”.
* ⚠️ Expressiveness allowed in onboarding/success moments (still within tokens).

### Branding prominence

* ✅ Prominent: Splash, Auth chooser, Onboarding Start/Complete.
* ✅ Subtle: Home, lists, settings, detail screens.

---

## 3. Color System

### 3.1 Brand palette (only allowed base hex values)

✅ **HARD RULE**: Only these hex values may appear as “base colors” in code. Any other neutrals must be derived via **opacity** of these.

| Token              | Value     | Usage                                  | Notes            |
| ------------------ | --------- | -------------------------------------- | ---------------- |
| `color.brand.navy` | `#032251` | Primary text, dark surfaces, dock base | Foundation       |
| `color.brand.blue` | `#2176AE` | Primary CTAs, links, progress fill     | Action           |
| `color.brand.sky`  | `#57B8FF` | Info, highlights, secondary chips      | Discovery/Info   |
| `color.brand.gold` | `#DD9D18` | Premium/locked cues, warning emphasis  | Use sparingly    |
| `color.neutral.0`  | `#FEFEFE` | Background & surfaces                  | Light foundation |

### 3.2 Derived neutrals (opacity-only)

✅ **HARD RULE**: Do not invent grayscale hex codes. Derive from Navy (light mode) or Off-white (dark mode).

**Light mode derived tokens**

* `color.text.primary`: `#032251`
* `color.text.muted`: `rgba(3,34,81,0.60)`
* `color.text.subtle`: `rgba(3,34,81,0.45)`
* `color.border`: `rgba(3,34,81,0.10)`
* `color.border.strong`: `rgba(3,34,81,0.18)`
* `color.fill.subtle`: `rgba(3,34,81,0.04)`
* `color.scrim`: `rgba(3,34,81,0.35)`

**Dark mode derived tokens**

* `color.bg`: `#032251`
* `color.surface`: `rgba(254,254,254,0.06)`
* `color.surface.strong`: `rgba(254,254,254,0.10)`
* `color.text.primary`: `#FEFEFE`
* `color.text.muted`: `rgba(254,254,254,0.70)`
* `color.border`: `rgba(254,254,254,0.10)`
* `color.scrim`: `rgba(0,0,0,0.55)`

### 3.3 Semantic colors

✅ **HARD RULE**: Girugi semantic colors are constrained. Use tokens below.

| Token                 | Value                    | Usage                              | Don’t                     |
| --------------------- | ------------------------ | ---------------------------------- | ------------------------- |
| `color.state.info`    | `#57B8FF`                | Info banners, helper highlights    | Don’t use for destructive |
| `color.state.success` | `#2176AE` (or `#57B8FF`) | Success toasts, completion accents | Don’t introduce green     |
| `color.state.warning` | `#DD9D18`                | Premium/locks, “attention” banners | Don’t use as primary CTA  |
| `color.state.error`   | `#D64545` (restricted)   | Error text/icon/border only        | Don’t use as page bg      |

✅ **HARD RULE**: `color.state.error` may be used only for:

* error text
* small icons
* 1dp borders / banners
  Never for large filled backgrounds.

### 3.4 Light & dark mode behavior

✅ **HARD RULE**

* Light mode: off-white background, navy text, subtle borders/shadows.
* Dark mode: navy background, translucent off-white surfaces, off-white text.

🧩 **DEFAULT** (buttons in dark mode)

* Primary button fill: **Sky** with **Navy** text if contrast is better.
* Blue fill is allowed if contrast meets AA.

### 3.5 Contrast rules

✅ **HARD RULE**

* Normal text ≥ **4.5:1**
* Large text (≥ 18sp bold) ≥ **3:1**
* Icon-only buttons must meet **3:1** against background.

**Do / Don’t**

* ✅ Do test contrast for: primary CTA, chips, banners, dock icons.
* ❌ Don’t place navy text on blue unless verified.

---

## 4. Typography

### 4.1 Fonts

✅ **HARD RULE**

* Primary: **Inter** (Expo Google Fonts recommended)
* Fallback: System (SF/Roboto)

### 4.2 Weights

| Weight | Use                              |
| -----: | -------------------------------- |
|    400 | Body                             |
|    500 | Buttons, labels, metadata        |
|    600 | Section headings, chip text      |
|    700 | Screen titles                    |
|    800 | Onboarding hero headlines (rare) |

### 4.3 Type scale tokens

✅ **HARD RULE**: Use tokens, not raw sizes.

| Token             | Size (sp) | Weight | Line Height | Usage                     |
| ----------------- | --------: | -----: | ----------: | ------------------------- |
| `type.h1`         |        24 |    800 |          30 | Hero/onboarding headlines |
| `type.h2`         |        20 |    700 |          26 | Screen titles             |
| `type.h3`         |        18 |    700 |          24 | Card titles               |
| `type.section`    |        16 |    600 |          22 | Section headers           |
| `type.body`       |        14 |    400 |          20 | Default text              |
| `type.bodyStrong` |        14 |    600 |          20 | Inline emphasis           |
| `type.caption`    |        12 |    500 |          16 | Helper/meta               |
| `type.micro`      |        11 |    600 |          14 | Chips/overlines           |

### 4.4 Accessibility & scaling

✅ **HARD RULE**

* Respect OS font scaling (Dynamic Type).
* Do not truncate critical text; allow wrapping.
* Avoid all-caps for sentences. (Micro labels only.)

🧩 **DEFAULT**

* If layout breaks at large font sizes: increase vertical spacing and wrap; do not shrink text.

---

## 5. Spacing & Layout System

### 5.1 Base unit & scale

✅ **HARD RULE**: base unit is **4dp**. All spacing values must be multiples of 4.

| Token      | dp |
| ---------- | -: |
| `space.0`  |  0 |
| `space.1`  |  4 |
| `space.2`  |  8 |
| `space.3`  | 12 |
| `space.4`  | 16 |
| `space.5`  | 20 |
| `space.6`  | 24 |
| `space.7`  | 28 |
| `space.8`  | 32 |
| `space.10` | 40 |
| `space.12` | 48 |

### 5.2 Screen padding rules

✅ **HARD RULE**

* Default horizontal padding: **16dp** (`space.4`)
* Compact devices (≤ 360dp width): **12dp** (`space.3`)
* Vertical section spacing: **12–16dp** (`space.3`–`space.4`)

### 5.3 Safe areas & dock clearance

✅ **HARD RULE**

* Always account for safe-area insets.
* When floating dock is visible, add bottom padding: `dockHeight + space.4 + safeAreaBottom`.

### 5.4 Layout constraints

✅ **HARD RULE**

* Single-column layout.
* Avoid dense two-column grids on phones.

🧩 **DEFAULT**

* If a screen needs “two-up” content: use horizontal carousel instead of grid.

### 5.5 Breakpoints (adaptive guidance)

* ≤ 360dp: compact spacing, fewer chips per row.
* 361–430dp: standard.
* ≥ 600dp: increase section spacing to 16–20dp; keep one-column.

---

## 6. Component Patterns

✅ **HARD RULE**: All core components must implement:

* `variant`
* `size`
* `disabled`
* `loading` (where applicable)
* accessible labels for icon-only

### 6.1 Button

**Purpose:** primary/secondary actions.

**Variants**

* `primary`: fill Blue (light) / Sky (dark default)
* `secondary`: outline border + transparent fill
* `tertiary`: text-only
* `danger`: Gold emphasis for irreversible confirmations (not red fill)

**States**

* default, pressed, disabled, loading

✅ **HARD RULES**

* Min height **44dp** (preferred 48dp).
* Only **one** primary button per screen (exceptions: onboarding step with sticky CTA + top CTA is forbidden).

**When NOT to use**

* Don’t use primary buttons for back navigation; use header back.

### 6.2 IconButton

**Purpose:** compact actions (share, save, bell, back).

* Circular 44–48dp
* Icon size 20–24dp

✅ Must have `accessibilityLabel`.

### 6.3 Input

**Variants:** `default`, `search`, `password`, `textarea`
**States:** default, focus, filled, error, disabled

✅ **HARD RULES**

* Visible label (caption) above input or accessible label.
* Error shown below field (caption size) + optional 1dp border in error color.

### 6.4 Select / Picker

**Purpose:** constrained choices (city/district/visa context).
✅ If list > 12 items → include search.

### 6.5 Chip

**Variants**

* `toggle` (selectable)
* `status` (non-interactive)
* `premium` (Gold outline + lock icon)

✅ Selected state must not rely on color alone (add check icon or weight change).

### 6.6 SegmentedControl

**Purpose:** in-screen switching (Guides categories, Search scopes).
✅ **HARD RULE**

* Active segment: Navy fill + white text
* Inactive: surface + border

### 6.7 Card

**Variants:** `default`, `interactive`, `dark`, `info`, `warning`
✅ Default radius: `radius.lg` (24dp)

### 6.8 ListRow

**Use:** settings, results lists.
✅ Must include pressed state using `color.fill.subtle`.

### 6.9 Banner

* `info`: Sky tint + navy text
* `warning`: Gold tint/border + navy text
* `error`: minimal, text-focused (no large red fills)

### 6.10 BottomSheet

✅ **HARD RULE**

* Top radius 28dp
* Drag handle visible
* Dismissible + focus trapped while open (accessibility)

### 6.11 Toast

✅ **HARD RULE**

* 2–4 seconds
* Not stacked more than 2 at once

### 6.12 Skeleton

✅ Use skeletons for list loading (avoid spinners in lists).

### 6.13 Floating Bottom Dock (Global Navigation)

✅ **HARD RULE**

* Always 5 tabs: Home, Guides, Food, Events, Community
* Floating pill + blur/translucency
* Active: navy circle with **Gold** icon (default)

**Dock visibility**

* ✅ Shown: main app tabs & child screens within tabs (unless full-screen modal).
* ✅ Hidden: Auth, Onboarding, system-level flows.

---

## 7. Visual Effects

### 7.1 Radius tokens

| Token         |  dp | Use                 |
| ------------- | --: | ------------------- |
| `radius.sm`   |  12 | inputs, small tiles |
| `radius.md`   |  16 | secondary surfaces  |
| `radius.lg`   |  24 | default cards       |
| `radius.xl`   |  28 | bottom sheets       |
| `radius.pill` | 999 | chips/pills/dock    |

✅ **HARD RULE**: Do not introduce new radius values in components.

### 7.2 Borders

* `border.thin`: 1dp using theme `color.border`
  ✅ No thick outlines except `premium` cards (still 1dp, stronger opacity).

### 7.3 Elevation / shadow tokens

✅ Keep shadows minimal; favor borders for separation.

| Token    | iOS (shadow)               | Android (elevation) | Use             |
| -------- | -------------------------- | ------------------: | --------------- |
| `elev.1` | opacity 0.06, blur 8, y 2  |                   1 | small surfaces  |
| `elev.2` | opacity 0.08, blur 12, y 4 |                   2 | cards           |
| `elev.3` | opacity 0.10, blur 16, y 6 |                   3 | dock / floating |

### 7.4 Blur / glass

✅ **Allowed only**

* Floating bottom dock
* Optional: a single hero overlay (not behind long text)

❌ **Forbidden**

* Blur in list rows or repeated cards (performance + readability).

### 7.5 Gradients

⚠️ Allowed only on onboarding hero areas and only subtle Sky→Blue.
✅ Never behind body text blocks.

---

## 8. Animation & Motion

### Motion philosophy

✅ Motion must communicate state change (selection, navigation, success). No decorative loops.

### Timing tokens

| Token         |  ms | Use                      |
| ------------- | --: | ------------------------ |
| `motion.fast` | 120 | press feedback           |
| `motion.base` | 180 | chip/segment transitions |
| `motion.slow` | 240 | sheet open/close         |

### Easing

✅ Default: `cubic-bezier(0.2, 0.8, 0.2, 1)` (ease-out feel)
⚠️ Bounce allowed only on completion moments (1x per flow).

### Reduced motion

✅ Respect OS reduce-motion:

* Replace slide with fade
* Remove scale “pop”
* Shorten durations ~30%

---

## 9. Iconography

### Style

✅ Single icon set only (recommended: **lucide-react-native**).

* Outline-first, occasional filled for active if supported.

### Stroke & grid

* 24×24 grid baseline
* Stroke ~2px equivalent

### Sizing tokens

| Token     | dp |
| --------- | -: |
| `icon.sm` | 16 |
| `icon.md` | 20 |
| `icon.lg` | 24 |
| `icon.xl` | 28 |

### Anti-patterns

* ❌ Mixing icon families
* ❌ Misaligned icons in circular buttons
* ❌ Icon-only controls without accessibility labels

---

## 10. Section & Page Patterns

### 10.1 Headers

✅ Pattern

* Left: Back or avatar
* Center: title only when needed
* Right: max 2 icon buttons

Spacing

* Top padding includes safe-area
* Header content height 56–64dp

### 10.2 Hero sections (detail screens / onboarding)

✅ Use:

* Rounded image header
* Title + 1–2 lines description
* Single primary CTA

### 10.3 Forms

✅ Required structure

* Label (caption)
* Field
* Helper/error (caption)
* Sticky CTA for long forms

### 10.4 Lists

✅ Required states

* Loading (skeleton)
* Empty (explain + primary fix action)
* Error (retry + preserve input)

### 10.5 Empty states

✅ Must include

* Icon/illustration
* 1 sentence explanation
* Primary action + optional suggestion chips

### 10.6 Error states

✅ Must include

* Plain cause
* Recovery action (Retry/Back)
* No loss of user-entered data

### 10.7 Loading states

✅ Prefer skeletons.
⚠️ Spinner allowed only inside a button or small inline block.

---

## 11. Accessibility Standards

✅ **HARD RULES**

* Touch targets ≥ **44×44dp**
* Color contrast: WCAG AA (see Section 3.5)
* Icon-only elements require `accessibilityLabel`
* Components must expose roles/states:

  * Buttons: role=button
  * Switch: role=switch + checked state
  * Segments/chips: selected state announced
  * Sheets: focus trapped while open

🧩 **DEFAULT**

* Focus ring: 2dp outline using Sky with subtle tint background.

---

## 12. Responsive & Adaptive Design

### Strategy

✅ Mobile-first; one-column.

### Breakpoints (guidance)

* ≤ 360dp: compact spacing, fewer simultaneous controls per row
* ≥ 600dp: increase spacing; keep one-column unless explicitly designed

### Touch vs pointer

✅ Assume touch primary. No hover-only affordances.

---

## 13. Code Reference & Implementation Guidance

### 13.1 Styling approach

✅ **HARD RULE**: Use design tokens via a theme layer.
Allowed implementations:

* StyleSheet + ThemeProvider (recommended)
* NativeWind **only if** it reads from token constants (no raw hex)

### 13.2 Token naming convention

✅ Use dot-notation in theme objects and camelCase in TS.

* `color.brand.navy`
* `space.4`
* `radius.lg`
* `type.h2`
* `motion.base`

### 13.3 File structure (recommended)

```
src/
  theme/
    tokens.ts
    theme.ts
    ThemeProvider.tsx
  components/
    Button/
    Card/
    SegmentedControl/
    BottomDock/
    ...
  screens/
  navigation/
  utils/
```

### 13.4 Example tokens (TypeScript)

```ts
// src/theme/tokens.ts
export const tokens = {
  color: {
    brand: {
      navy: "#032251",
      blue: "#2176AE",
      sky:  "#57B8FF",
      gold: "#DD9D18",
      offWhite: "#FEFEFE",
    },
    state: {
      error: "#D64545", // restricted: text/icon/border only
    },
  },
  space: { 0:0, 1:4, 2:8, 3:12, 4:16, 5:20, 6:24, 7:28, 8:32, 10:40, 12:48 },
  radius: { sm:12, md:16, lg:24, xl:28, pill:999 },
  type: {
    h1: { size:24, weight:"800", lineHeight:30 },
    h2: { size:20, weight:"700", lineHeight:26 },
    h3: { size:18, weight:"700", lineHeight:24 },
    section: { size:16, weight:"600", lineHeight:22 },
    body: { size:14, weight:"400", lineHeight:20 },
    caption: { size:12, weight:"500", lineHeight:16 },
    micro: { size:11, weight:"600", lineHeight:14 },
  },
  motion: { fast:120, base:180, slow:240 },
} as const;
```

### 13.5 Example theme mapping

```ts
// src/theme/theme.ts
import { tokens } from "./tokens";

export const lightTheme = {
  mode: "light",
  bg: tokens.color.brand.offWhite,
  surface: tokens.color.brand.offWhite,
  textPrimary: tokens.color.brand.navy,
  textMuted: "rgba(3,34,81,0.60)",
  border: "rgba(3,34,81,0.10)",
  fillSubtle: "rgba(3,34,81,0.04)",
  primary: tokens.color.brand.blue,
  info: tokens.color.brand.sky,
  warning: tokens.color.brand.gold,
  error: tokens.color.state.error,
} as const;

export const darkTheme = {
  mode: "dark",
  bg: tokens.color.brand.navy,
  surface: "rgba(254,254,254,0.06)",
  textPrimary: tokens.color.brand.offWhite,
  textMuted: "rgba(254,254,254,0.70)",
  border: "rgba(254,254,254,0.10)",
  fillSubtle: "rgba(254,254,254,0.06)",
  primary: tokens.color.brand.sky, // default
  info: tokens.color.brand.sky,
  warning: tokens.color.brand.gold,
  error: tokens.color.state.error,
} as const;
```

### 13.6 Component abstraction rule

✅ **HARD RULE**

* Abstract into a reusable component if:

  * used ≥ 3 times **OR**
  * encodes a design rule (chips, cards, list rows, banners, dock)

⚠️ Inline styling allowed only for one-off layout composition using tokens.

---

## 14. Cursor / AI-Specific Instructions (CRITICAL)

### 14.1 Non-negotiables (must follow)

✅ **HARD RULES**

1. **No raw colors** in UI components (use tokens/theme).
2. **No arbitrary spacing/radius** (use token scale).
3. **One primary CTA per screen**.
4. **All list screens** must ship with **loading + empty + error** states.
5. **Icon-only** controls must have `accessibilityLabel`.
6. **Dock** must match spec (floating pill + blur + 5 tabs).

### 14.2 If a case is unclear

🧩 **DEFAULT decision order**

1. Reuse the closest existing pattern (Guides/Food/Events/Forum).
2. Compose with `Card` + `ListRow` + `Button`.
3. Choose semantic intent:

   * Action → `primary` (Blue/Sky)
   * Info → Sky
   * Warning/Premium → Gold
4. Keep layout simple, one-column, and readable.

### 14.3 Adding new patterns

✅ **HARD RULE**

* If new UI requires a new component variant or token:

  1. Implement behind a feature flag (if possible)
  2. Add to this style guide **in the same PR**
  3. Provide usage rules + states + accessibility notes

### 14.4 Preventing drift

✅ Add lint/checks:

* Disallow hex literals in component code (except in `tokens.ts`)
* Disallow non-token spacing numbers for margins/padding/radius

---

## 15. Versioning, Ownership & Maintenance

### Ownership

* Primary owner: Design Systems (Product Design + Frontend Lead)
* Reviewers: Accessibility + Mobile performance reviewer

### Versioning (SemVer)

* **MAJOR**: token rename/removal, breaking component API changes
* **MINOR**: new component/variant/token (backward compatible)
* **PATCH**: small visual fixes, documentation clarifications

### Update rules

✅ **HARD RULE**

* No token changes without:

  * updated theme mapping
  * migration note
  * changelog entry

---

## 16. Common Mistakes & Anti-Patterns

### Visual drift

* ❌ Using custom gray hex values
* ❌ Mixed radii on one screen (sharp inputs + round cards)
* ❌ Overusing Gold (Gold must feel special)
* ❌ Sky used as body text color

### Interaction regressions

* ❌ Missing pressed/disabled/loading states
* ❌ Multiple primaries on one screen
* ❌ Sheets without handle/dismiss
* ❌ Losing form input on error

### Accessibility regressions

* ❌ Icon buttons without labels
* ❌ Low-contrast chip text
* ❌ Touch targets < 44dp

### Performance traps (RN)

* ❌ Blur on large areas or inside FlatLists
* ❌ Heavy shadow on every list item
* ❌ Unoptimized images (no sizing/caching)
* ❌ Layout animations on huge lists

---

## Changelog

### v0.2.0 — 2025-12-19

* Rewrote the guide as an enforceable “contract” with HARD/SOFT/DEFAULT rules
* Tightened color constraints (no non-token hex; opacity-derived neutrals only)
* Expanded component requirements (states, accessibility, dock rules)
* Added Cursor/AI non-negotiables and default decision order
* Reason: Reduce ambiguity and prevent UI drift during AI-assisted development

### v0.1.0 — 2025-12-19

* Initial style guide creation
* Defined core tokens, layout rules, and baseline component patterns
* Reason: Establish a single source of truth for the app UI
