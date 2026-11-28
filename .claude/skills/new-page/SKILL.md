---
name: new-page
description: Use when adding a new page or route to this Next.js app (src/app/**/page.tsx), or restructuring one. Enforces SPA-style navigation, the cacheComponents/Suspense rules of this Next 16 setup, shadcn/Tailwind conventions, and readable, well-commented code.
---

# New page in next-ai-agent

Stack: Next.js 16 (App Router, `src/`), React 19, TypeScript, Tailwind 4, shadcn/ui (base-nova), lucide icons, Inter font, **pnpm only** (never npm/npx; use `pnpm dlx`).

## 0. Before writing code

- `AGENTS.md` warns this Next.js differs from training data. Read the relevant guide in `node_modules/next/dist/docs/01-app/` before using any Next API you are not certain about.
- Look at the existing page (`src/app/page.tsx`) and `src/components/chat/` and mirror their structure instead of inventing a new one.

## 1. SPA behaviour (no full page reloads)

The app must feel like a single-page app: navigation swaps the page content while shared UI stays mounted.

- **Internal links use `next/link` `<Link>`**, never `<a href>` or `window.location`. `<Link>` prefetches and does a client-side transition.
- **Programmatic navigation** uses `useRouter()` from `next/navigation` (`router.push`), inside a Client Component only.
- **Shared chrome lives in a layout** (`layout.tsx`), not in each page, so the sidebar/header are not remounted on navigation. Put route-group layouts in `src/app/(group)/layout.tsx`.
- **Shareable UI state lives in the URL** (`searchParams`, dynamic segments), not in component state, so back/forward and refresh work.
- Give every route a `loading.tsx` so navigation shows a skeleton immediately and the layout stays interactive.

## 2. Files per route

```
src/app/<route>/
  page.tsx        # Server Component, thin: composes feature components
  loading.tsx     # instant skeleton shown while the page streams
  error.tsx       # "use client"; recoverable error UI with a reset button
  not-found.tsx   # only for dynamic routes that call notFound()
```

- **`page.tsx` renders exactly one parent component** (for example `<ChatPage />`) and nothing else: no inline helper components, no mock data, no logic. Every component it uses is defined in its own file under `src/components/<feature>/`. The parent component owns the `<Suspense>` boundary when the route reads runtime data.
- `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx` use **default exports**. Every other component uses a **named export**.
- Export `metadata` (or `generateMetadata`) with a specific `title` and `description`.
- Feature UI goes in `src/components/<feature>/`. Reusable primitives come from `src/components/ui/` (shadcn). Add more with `pnpm dlx shadcn@latest add <name>`.
- Types, mock data and helpers go in `src/lib/`. Do not put logic in `page.tsx`.

## 3. Runtime data rules (`cacheComponents` is ON)

`searchParams`, `params`, `cookies()` and `headers()` are runtime data. Awaiting them directly in a page causes the "Blocking Route" error. Make the page itself synchronous and read them inside a `<Suspense>` child:

Each piece lives in its own file; `page.tsx` only renders the parent:

```tsx
// src/app/route/page.tsx: just the parent component
export default function Page({ searchParams }: PageProps<"/route">) {
  return <RoutePage searchParams={searchParams} />;
}

// src/components/route/route-page.tsx: parent, owns the Suspense boundary
export function RoutePage({ searchParams }: { searchParams: PageProps<"/route">["searchParams"] }) {
  // The shell is static; only RouteView waits for request data.
  return (
    <Suspense fallback={<RouteSkeleton />}>
      <RouteView searchParams={searchParams} />
    </Suspense>
  );
}

// src/components/route/route-view.tsx: reads the runtime data
export async function RouteView({ searchParams }: { searchParams: PageProps<"/route">["searchParams"] }) {
  const { q } = await searchParams; // Safe: we are inside Suspense.
  // ...
}
```

- `PageProps<"/path">` and `LayoutProps<"/path">` are the typed helpers; `params` and `searchParams` are Promises.
- Use `export const instant = true` on a segment to have Next validate that navigating into it is instant.

## 4. Server vs Client components

- Default to **Server Components**. Add `"use client"` only to the smallest leaf that needs state, effects, event handlers or browser APIs (for example the chat composer once it uses `useChat`).
- Never import server-only code or read secrets (`GOOGLE_GENERATIVE_AI_API_KEY`) in a Client Component. Model calls belong in route handlers under `src/app/api/`.

## 5. Styling and UI

- Use theme tokens (`bg-background`, `text-muted-foreground`, `border`) and `cn()` from `@/lib/utils`. No hard-coded hex colors.
- Icons come from `lucide-react`. Decorative icons get `aria-hidden`; icon-only buttons get an `aria-label`.
- Mobile first. Use `h-dvh` for full-height layouts, and check narrow and wide widths.
- Cover the states a page can be in: loading, empty, error, success. Respect `motion-reduce`.
- Accessibility: one `<h1>` per page, labelled form controls, visible `focus-visible` rings, semantic landmarks (`main`, `nav`, `aside`).

## 6. Readability and comments

- **Comment the why, not the what.** Do not narrate obvious code. Do explain non-obvious constraints, trade-offs, and anything a beginner would trip over (for example "inside Suspense because searchParams is runtime data").
- Every exported component gets a short JSDoc describing what it renders and any non-obvious props.
- Group long JSX with short section comments (`{/* Message list */}`) only where structure is not obvious from names.
- Keep files small (aim for under about 150 lines). Split when a file does more than one job.
- Descriptive names, early returns, no dead code, no commented-out code, no `any`.
- Props are typed with a named type or inline object type directly above the component.
- Temporary scaffolding (mock data, `?state=` preview switches) is marked with a comment saying what replaces it.

## 7. Verify before saying "done"

```bash
pnpm exec tsc --noEmit   # types
pnpm lint                # eslint
pnpm dev                 # open the route; check desktop and ~390px mobile widths
```

Report what was checked and what was not (for example "not opened in a browser").
