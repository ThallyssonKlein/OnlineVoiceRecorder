# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start dev server (Turbopack, localhost:3000)
npm run build    # Production build (Turbopack)
npm run start    # Serve production build
npm run lint     # Run ESLint
npm test         # Run Jest unit tests (npm run test:coverage for coverage)
```

Tests use Jest + React Testing Library (`*.test.ts(x)` next to the source). Playwright is installed but has no test files yet.

After editing source or test files, always follow the `rule-verify-after-edit` skill before declaring the task done.

## Architecture

Single-page Next.js 16 app using the App Router, with sources under `src/`. `src/app/page.tsx` renders the `VoiceRecorder` component, which composes the `useVoiceRecorder` and `useMp3Download` hooks (`@hooks`) with components (`@components`), services (`@services`: microphone recording, MP3 encoding, file download, logger) and utils (`@utils`). Path aliases are defined in `tsconfig.json` and `jest.config.ts`.

**State machine**: The recorder cycles through states — `idle → recording ⇄ paused → reviewing` — controlled via the hook's returned handlers (`start`, `handlePause`, `handleResume`, `handleStop`, `handleDelete`). The UI renders different controls based on the current state. One `MediaRecorder` lasts the whole recording, pauses included; separate recordings cannot be joined into one playable file.

**Styling**: Tailwind CSS v4 via `@import "tailwindcss"` in `globals.css`. No config file — v4 uses zero-config CSS-first approach.

## Next.js 16 Breaking Changes (vs. your training data)

- **Turbopack is default**: `next dev` and `next build` both use Turbopack. Custom webpack config will break builds — use `--webpack` flag to opt out.
- **Async Request APIs only**: `cookies()`, `headers()`, `draftMode()`, and `params` in layouts/pages are async-only. Synchronous access was removed.
- **`middleware` → `proxy`**: The `middleware.ts` convention is deprecated; use `proxy.ts`. Edge runtime is NOT supported in proxy (nodejs only).
- **`revalidateTag` requires second arg**: Now takes a `cacheLife` profile as the second argument.
- **Stable cache APIs**: Use `cacheLife`/`cacheTag` directly (no `unstable_` prefix).
- **ESLint**: Uses the ESLint CLI directly (`eslint`), not `next lint`.

Before writing code that touches routing, caching, or middleware, read the relevant guide in `node_modules/next/dist/docs/`.

## Modern web guidance

Before writing or changing HTML, CSS, or client-side JS/React UI code (dialogs, popovers, forms, layout, animations, accessibility, performance), invoke the `modern-web-guidance` skill first and follow its guides. Prefer native platform features over custom JS or heavy libraries. Skip it for backend, config/tooling, and test-only changes.
