# Girugi

A multilingual "Korea Life Hub" for foreigners living in Korea.

## Repo Structure

- `apps/mobile`: React Native (Expo) mobile application.
- `apps/admin`: Next.js admin CMS.
- `packages`: Shared libraries and types.

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm (comes with Node.js)
- Expo Go (for mobile development)

### Running the Mobile App

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the mobile app:
   ```bash
   npm run mobile
   ```

3. Scan the QR code with Expo Go (Android) or Camera (iOS).

### Running the Admin CMS

1. Install dependencies (if not already done):
   ```bash
   npm install
   ```

2. Start the admin app:
   ```bash
   npm run admin
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Supabase Setup

1. **Local Development**:
   - Install Supabase CLI: `npm install -g supabase`
   - Initialize Supabase: `supabase init`
   - Start Supabase: `supabase start`
   - Link your project: `supabase link --project-ref <your-project-ref>`

2. **Environment Variables**:
   - Copy `.env.example` to `.env` in respective app directories.
   - Populate `SUPABASE_URL` and `SUPABASE_ANON_KEY`.

See `app-guidelines/PROJECT_REQUIREMENTS.md` for detailed requirements.

