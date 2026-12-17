# Kokoro Mobile (→ Hakanai)

The learner-facing Expo application. It consumes the Express/MongoDB API while
the web frontend remains available for engine diagnostics and development tools.

**Project truth lives outside this folder:** read `/AGENTS.md` and
`/docs/project/INDEX.md` first. Product state, lesson/moment rules, architecture
and decisions are in `/docs/project/`. This README only covers mobile-specific
setup and verification.

## Stack (trust `package.json` / `app.json`)

- Expo SDK **58**, React Native **0.88**, React 19.3, expo-router (typed routes),
  Zustand, react-native-reanimated, react-native-svg, expo-speech,
  expo-haptics, expo-image.
- New Architecture enabled; portrait-only; fixed light warm-paper theme
  (`constants/kokoro-theme.ts` carries the product tokens; leftover
  `constants/theme.ts` / `themed-*` files are Expo template residue).
- Expo Go on the owner's phone has previously lagged the project SDK; verify the
  installed Expo Go version matches before testing. Expo web is not faithful for
  haptics/speech/reduce-motion/card layering.
- Read the exact versioned docs at https://docs.expo.dev/versions/v58.0.0/
  before writing mobile code. (The untracked local `mobile/AGENTS.md` still says
  v54 and is stale.)

## Current mobile slice

- Map home with roadmap units/nodes, lesson detail sheet, roadmap selector
- Review of the Day strip + preview sheet (backend-driven)
- Teaching-before-assessment lesson player: focus, ordered tracing, synthesis
  words, interactive golden-hour moments, recap (see
  `components/lesson/`)
- Native question session with immediate feedback, extend-on-struggle, Result
- Tabs: Map, Review, Progress, Profile — Review/Progress/Profile are currently
  placeholders / product-direction stubs
- Everything runs as `userId: 'guest'`; no auth or profile selection yet

Lesson content is served by the backend (`GET /api/lessons/:lessonId/content`);
the mobile app is presentation/navigation only and does not write learner state
from teaching interactions.

## Local setup

```bash
npm install --prefix mobile
```

Start the backend from the repo root:
```bash
npm run dev
```

Start Expo:
```bash
npm run mobile:start
```

The API host is derived at runtime from the Expo dev server address on port
5050 (`services/kokoro-api.ts`): it checks `expoConfig.hostUri`,
`expoGoConfig.debuggerHost`, `linkingUri` (and `window.location.hostname` on
web). No `.env` is required for normal LAN use; `EXPO_PUBLIC_API_URL` in
`.env.example` is stale and not read. Tunnel mode does not work; after switching
networks restart Expo with `npx expo start -c`. Never put secrets in
`EXPO_PUBLIC_*` variables.

## Verification

```bash
npm run mobile:lint
npm run mobile:typecheck
cd mobile && npx expo export --platform web
```

## Architecture boundary

The mobile app owns learner-facing presentation and navigation. The backend
remains source of truth for roadmap progress, recommendations, question
selection, attempts, memory, SkillState, ReviewTask and review completion. See
`/docs/project/ARCHITECTURE.md` and `/docs/project/LESSONS_AND_MOMENTS.md`.
