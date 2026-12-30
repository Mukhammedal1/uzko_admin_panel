# Uzko Admin Panel

This project is a new admin panel. It MUST follow the architecture below (structure, conventions, tooling). The list of admin panel pages and features comes from the user; do not invent them.

---

# Frontend Architecture Guide (Next.js Pages Router + TanStack Query)

This document describes the architecture of an existing production frontend (an ERP web app). Use it as a strict blueprint to build a new **admin panel** with the same structure, conventions and tooling. Everything marked **MUST** is a hard rule of the project. Follow the file layout and naming exactly.

---

## 1. Stack

| Area | Choice |
|---|---|
| Framework | Next.js 16, **Pages Router** (NOT App Router), `src/` directory, React 19, TypeScript strict |
| Data fetching | `@tanstack/react-query` v5 (all server state), custom `fetch` wrapper |
| Forms | `react-hook-form` + `zod` (v4) via `@hookform/resolvers` |
| UI | Tailwind CSS v4, shadcn/ui (style `base-nova`, built on `@base-ui/react`), `lucide-react` icons, `class-variance-authority`, `tw-animate-css` |
| i18n | `next-intl`, 3 locales: `uz` (Latin, default), `ru`, `uz_cryl` (Cyrillic). No locale URL prefix, locale stored in the `locale` cookie |
| Theme | `next-themes` (class strategy, light/dark/system) |
| Toasts | `react-toastify` |
| Money | `decimal.js` (never raw floats) |
| Misc | `date-fns`, `react-day-picker`, `recharts`, `@tanstack/react-virtual`, `jsbarcode`, `qrcode.react` |
| Build | `output: "standalone"`, Docker multi-stage (node 24 alpine) |

Scripts: `npm run dev` (port 3000), `npm run build`, `npm run start`, `npm run lint`.

Environment variables:
- `NEXT_PUBLIC_API_URL` = `/api/v1` (relative, so the app works from any device on the network).
- `API_PROXY_TARGET` = backend origin, e.g. `http://localhost:3002`.
- `next.config.ts` rewrites `/api/:path*` -> `${API_PROXY_TARGET}/api/:path*`. **The browser never calls the backend directly.**

---

## 2. Folder structure

```
src/
  pages/                 only one-line re-export files (Next.js discovers routes only here)
  app/                   ALL project code; alias "@/*" -> src/app/*
    pages/               real page files; path = route
    features/<page>/     page-specific components, one folder per page
    component/
      ui/                raw shadcn/ui (never hand-edit for app behavior)
      base/<topic>/      our reusable "Base*" components built on ui/
    layouts/             <Name>Layout.tsx + layouts/<name>/ parts
    rest/
      service/<topic>/   endpoint functions (only place that talks to backend)
      query/<topic>/     TanStack Query hooks (always go through a service)
    composable/          reusable React hooks (use* prefix, logic only, no JSX)
    constants/<topic>/   static data, file `<topic>.constants.ts`
    types/               every type/interface, flat files `<topic>.types.ts`
    validate/<topic>/    zod schemas, file `<formName>.zod.ts`
    utils/               pure helpers (formatting, decimal, menu, etc.)
    plugins/             third-party setup (query client, i18n, theme, toast, RHF)
    api/intercept.ts     http client + token storage + refresh logic
    locales/             uz.json, ru.json, uz_cryl.json
    lib/                 locale.ts (set locale cookie), utils.ts (cn)
    globals.css          Tailwind + theme CSS variables
public/                  static assets
```

**Routing re-export rule (MUST):** every page in `src/app/pages/x/y.tsx` has a mirror in `src/pages/x/y.tsx` containing exactly:

```ts
export { default } from "@/pages/x/y";
```

Add/rename/delete both together. The only exception is `src/pages/_app.tsx`, which also has `import "@/globals.css";` (Next allows global CSS only there).

Never create `app/` route files (`page.tsx`, `layout.tsx`, `route.ts`) inside `src/app/` - that makes Next treat it as an App Router dir. Never create files in the project root other than under `src/` and `public/`.

No Server Components, no Server Actions, no `next/navigation`, `next/headers`, `next-intl/server`. Use `useRouter` from `next/router`.

---

## 3. App bootstrap (`src/app/pages/_app.tsx`)

Provider order, outermost first: `ThemeProvider` -> `I18nProvider` -> `ToastProvider` -> `QueryProvider` -> `getLayout(<Component/>)`.

- `MyApp.getInitialProps` reads the `locale` cookie (server: request header; client: `document.cookie`) and passes it to `I18nProvider`.
- Each page may define `Page.getLayout`. The layout stays mounted between navigations (header/menu state preserved).
- Page type: `NextPageWithLayout` from `types/page.types.ts`.

---

## 4. Auth and HTTP client (`src/app/api/intercept.ts`)

One `http` object, built on `fetch`:

```ts
http.get<T>(path, { params, auth?, headers? })
http.post<T>(path, body, options?)
http.put / http.patch / http.delete
http.upload<T>(path, formData, onProgress)   // XHR, upload progress
http.download(path, body?, options?)         // returns { blob, filename } (reads content-disposition)
```

- Base URL = `NEXT_PUBLIC_API_URL`. `params` with `undefined`/`null` values are dropped automatically.
- `auth: false` for public endpoints (login, register, reset password).
- JSON bodies are stringified; `FormData` is sent as-is.
- Errors throw `ApiError { status, data }`.
- **Tokens** live in `localStorage`: `access_token`, `refresh_token`, `user_id` (helper `tokenStorage`). `Authorization: Bearer <access_token>` is added to every authed request.
- **401 handling:** one shared in-flight refresh (`POST /auth/refresh` with `{ user_id, refresh_token }`). On success the original request is retried once. On failure tokens are cleared and the browser is redirected to the login path.
- Login: `POST /auth/signin` -> `{ access_token, refresh_token, user_id }`. On success store tokens, then invalidate the `["auth","me"]` query.
- Current user + permissions/menu: `GET /auth/me` (`useMeQuery`).

Auth gating: `useAuthReady()` returns whether a token exists; **every query hook sets `enabled: authReady`** so nothing fires before login. `DefaultRouteGuard` redirects anonymous users to login.

---

## 5. Server state: services and queries

### Service (`rest/service/<topic>/<topic>.service.ts`)

Plain object of endpoint functions. Nothing else.

```ts
import { http } from "@/api/intercept";
import type { BarcodeTemplate } from "@/types/barcode-settings.types";

export const barcodeTemplateService = {
  get: () => http.get<BarcodeTemplate>("/barcode-templates"),
  update: (payload: BarcodeTemplate) =>
    http.patch<BarcodeTemplate>("/barcode-templates", payload),
};
```

### Query hooks (`rest/query/<topic>/<topic>.query.ts`)

Same topic name as the service. Export a `keys` object plus hooks. Queries NEVER call `fetch`/`http` directly.

```ts
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useAuthReady } from "@/composable/useAuthReady";
import { barcodeTemplateService } from "@/rest/service/barcode-template/barcode-template.service";

export const barcodeTemplateKeys = { detail: ["barcode-template"] as const };

export function useBarcodeTemplateQuery() {
  const authReady = useAuthReady();
  return useQuery({
    queryKey: barcodeTemplateKeys.detail,
    queryFn: barcodeTemplateService.get,
    enabled: authReady,
  });
}

export function useUpdateBarcodeTemplateMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: barcodeTemplateService.update,
    onSuccess: (template) =>
      queryClient.setQueryData(barcodeTemplateKeys.detail, template),
  });
}
```

Paginated lists use `placeholderData: keepPreviousData`. Polling uses `refetchInterval`.

### Query client defaults (`plugins/tanstack-query.tsx`)

`staleTime 5s`, `gcTime 5s`, `refetchOnWindowFocus: false`, queries retry up to 2 times except for 4xx `ApiError`, mutations never retry.

### Global toasts (no per-call boilerplate)

- **Errors:** `useApiErrorToast` subscribes to the query and mutation caches and shows `toast.error` for every failure. Message priority: mapped backend message (`API_ERROR_MESSAGE_KEYS` -> translation) -> raw API message -> network/server/unknown translation. Skip it with `meta: { silent: true }`. 401 on queries is ignored.
- **Success:** set `meta: { toast: "<key>" }` on a mutation (`MutationToastKind`, translations in the `toast` topic) and `useApiSuccessToast` shows it.

---

## 6. Layouts and dynamic menu

- `layouts/DefaultLayout.tsx` fills the screen: `h-dvh`, fixed `DefaultHeader` (modules as tabs), optional `DefaultSubNav` (pages of the active module), scrolling-free `main` (`px-2 py-[5px] bg-page`), `DefaultFooter`. Content that scrolls does so inside its own `overflow-auto` container (`min-h-0 flex-1`).
- `AuthLayout.tsx` for login/register pages. Each exports `getDefaultLayout` / `getAuthLayout`.
- Layout parts live in `layouts/default/` (Header, SubNav, Footer, Nav, RouteGuard, Notifications, ...).
- **The menu is NEVER hardcoded.** `GET /auth/me` returns `modules[]` and `pages[]` (each with `key`, `order`, localized `name {uz, ru, uz_cryl}`, `module_id`, nested `children`, module `icon.uuid`). `utils/menu.ts` (`extractMenu`) normalizes it; route = `/<module.key>/<page.key>`. Icons are served from `/files/serve/<uuid>` and rendered with `BaseIconMask`. `DefaultRouteGuard` redirects users away from routes not in their menu.
- A catch-all page `pages/[module]/[page].tsx` renders `PageStub` ("coming soon") for menu pages that have no real page yet. To build a page: create `pages/<module>/<page-key>.tsx` (+ the `src/pages` re-export); the explicit file wins over the catch-all.

---

## 7. Pages and features

A page file stays thin: render one feature component and set the layout.

```tsx
import { SuppliersList } from "@/features/supplier/SuppliersList";
import { getDefaultLayout } from "@/layouts/DefaultLayout";
import type { NextPageWithLayout } from "@/types/page.types";

const Page: NextPageWithLayout = () => <SuppliersList />;
Page.getLayout = getDefaultLayout;
export default Page;
```

- Feature components: `features/<page>/<Name>.tsx` (e.g. `features/product/CreateOrUpdate.tsx`). Page-specific code NEVER goes to `component/`.
- A component reused across pages becomes `Base<Name>` in `component/base/<topic>/`.
- Feature-local hooks stay in the feature folder (`features/cash/useSaleReceiptPrint.ts`); shared hooks go to `composable/`.

### Page content structure (MUST)

A page has exactly **two containers**: the sub-nav tabs container (from the layout) and **one content container** `rounded-xl border bg-card`. Everything else (stats, toolbar, table, pagination) lives inside that single container, separated by inner `border-b` / `border-t`. Gap between any two containers/cards/tiles is always `gap-1` (4px). Page/feature roots never add outer padding or horizontal margin; they use `flex min-h-0 flex-1 flex-col`.

Typical list page: toolbar (search, filters) -> `BaseStats` (optional) -> `BaseTable` (scrolls inside) -> `BasePagination` footer.

---

## 8. Base components (`component/base/<topic>/Base*.tsx`)

Rules (MUST):
- Presentational and controlled: props in, callbacks out (`onChange`, `onSelect`, `onClear`...). They never fetch, read stores, or navigate.
- Pages/features use `Base*` components, not raw shadcn, whenever one exists.
- Folder per topic, `Base` prefix on every file.

Existing set (replicate the ones you need): `input/` (BaseInputText, Password, Addon [numeric + currency], Date, Phone, Search, Textarea, Range, File, Autocomplete, Barcodes), `select/` (BaseSelect, BaseSelectMulti, BaseSelectCascade), `table/` (BaseTable, BaseTableSaved, BaseTableParts, BaseTableColumnsMenu), `pagination/BasePagination`, `tabs/BaseTabs`, `chips/BaseChips`, `period/BaseInputPeriod`, `stats/BaseStats`, `statistics/*`, `price/BaseMoneyList`, `chart/BaseChartBars`, `button/*` (Edit, Delete, View, Pay, ThemeToggle), `image/BaseImagePreview`, `icon/BaseIconMask`, `page/BasePagePlaceholder`, `brand/BaseLogo`.

### Select (MUST)
- Always `BaseSelect` (never raw shadcn `Select` in pages/features). It has a built-in search field (filters by label, case-insensitive, Enter picks the first match). Pass `searchable={false}` only for tiny option lists.
- Option look is defined once in `SelectItem` of `ui/select.tsx`: dropdown has one `border-border` border; selected option uses `border-primary bg-primary/10 text-primary`; no check icon. Never restyle per select.

### Required fields (MUST)
Every required input shows a red `*` after its label via the `required` prop (`<span className="text-destructive">*</span>`). All Base inputs support `required`; new ones must too. Validation itself lives only in zod.

### Tables (MUST)
- Never write raw `<table>/<tr>/<td>` in pages/features. Use `BaseTable` with `columns` (`key`, `header`, `cell(row)`, `headerClassName`, `cellClassName`, `toggleable`), `rows`, `getRowKey`, `emptyLabel`, `loading`, `minWidthClassName`.
- For custom structure (expandable rows, colgroup) use the unstyled parts from `BaseTableParts.tsx`.
- **Column visibility:** every table has a column-settings button (`Columns2` icon, `BaseTableColumnsMenu`) in the last header cell. Persist with `useColumnVisibility("<page>.columns", defaults)` (localStorage); defaults object in the page's constants file; `BaseTableSaved` wraps this.
- Very long lists use `useVirtualRows` + `@tanstack/react-virtual`.

---

## 9. Constants, types, validation, forms

- **Constants** (`constants/<topic>/<topic>.constants.ts`): all static data (option lists, column defaults, storage keys, limits). No static data inside components. Constants hold translation **keys**, translated where rendered. Shared data -> `constants/common/common.constants.ts`.
- **Types** (`types/<topic>.types.ts`, flat, no subfolders): every `type`/`interface` of the project. Not allowed inside pages, components, services or queries. Form value types: `z.infer<typeof schema>` exported from the topic's types file.
- **Zod** (`validate/<topic>/<formName>.zod.ts`): schemas live only here. Error messages are translation keys (`"validation.required"`).

```ts
import { z } from "zod";

export const loginSchema = z.object({
  phone_number: z.string().min(1, "validation.required"),
  password: z.string().min(1, "validation.required"),
});
```

- **Forms:** `useZodForm(schema, options)` from `plugins/react-hook-form.ts` (wires zodResolver and defaults `mode: "onSubmit"`, `reValidateMode: "onChange"`, `shouldFocusError: true`). Submit with a mutation hook from `rest/query`.

---

## 10. i18n

- `useTranslations("<topic>")` from `next-intl` in components. All user-visible text (labels, buttons, placeholders, validation messages, empty states) comes from translations; never hardcode.
- Files: `locales/uz.json`, `ru.json`, `uz_cryl.json`. Top-level keys = topics mirroring constants/types/validate topics. **All 3 files must have exactly the same keys** (`uz.json` is the source of truth for key types). Adding a key to one file only is forbidden.
- Switch language: `setLocale(locale)` from `lib/locale.ts` (writes cookie) then `router.replace(router.asPath)` so `getInitialProps` re-runs.
- Backend names come localized as `{ uz, ru, uz_cryl }`; render with `getLocalizedName(name, locale)` and fall back to `uz`.
- Common topics: `common`, `errors`, `toast`, `validation`.

---

## 11. Theme and styling

- Colors only from shadcn CSS variables in `globals.css` (`bg-background`, `text-foreground`, `bg-primary`, `border-border`, `bg-card`, `bg-muted`, `text-destructive`, `bg-page`, ...). **Never hardcode colors** and never use `dark:` with literal colors. Semantic extras exist: `success`, `warning`, `destructive`.
- Palette "Monochrome" + brand primary; base radius `0.5rem`. To restyle, change variables in `globals.css` only.
- Mode via `useThemeMode()`; switcher UI `BaseThemeToggle`.
- Page background `bg-page` (= `var(--muted)`).

### UX rules (MUST)
- **Smooth UI:** nothing appears/disappears/resizes abruptly. Content added after a user action is wrapped in a parent with the `animate-expand` utility (single child, ~220ms, fades in and expands height). Do not animate content present on first render. Hover/focus/state changes use `transition-colors duration-150/200`. Every animation has a `motion-reduce:` fallback.
- **Cursors:** every clickable control shows `cursor-pointer` (set globally for buttons/checkboxes; add it to custom clickable elements). Disabled controls use `cursor-not-allowed`. Do not use `cursor-default` on clickable parts of shadcn components.
- **Responsive:** mobile-first Tailwind (`sm:`/`md:`/`lg:`/`xl:`), works from 360px up. No fixed pixel widths; use `min-w-0`, `max-w-*`, `w-full`. The page body never scrolls horizontally (wide content scrolls inside `overflow-x-auto`). Tap targets about 40px. Long translations (`ru`, `uz_cryl`) must wrap/truncate cleanly.
- Every number input accepts at most 15 digits total (`NUMERIC_MAX_DIGITS`, `sanitizeNumeric` in `utils/number-input.ts`; `BaseInputAddon numeric` does it).

---

## 12. Money and decimals (if the admin panel shows money)

Never use raw float math. Use `utils/decimal.ts` (`roundMoney`, `addMoney`, `subMoney`, `mulMoney`, `divMoney`, `roundDecimals`, `convertMoney`) built on `decimal.js`. Rounding is always **half-up to at most 2 decimals** (`1.234 -> 1.23`, `1.235 -> 1.24`); never `Math.floor/ceil` or ROUND_UP/ROUND_DOWN. What the user sees must be computed with the same values and rounding that are sent to the backend. Currencies are always referenced by the **business_currency id**, not the global currency id.

---

## 13. Code style (MUST)

- **No comments** in pages and components (unless the user explicitly asks).
- Prettier formatting; ESLint (`eslint-config-next`) must pass for touched files.
- No literal text in JSX, no literal colors, no static data in components, no types in components.
- Use `@/` alias imports, never deep relative paths.
- Named exports for components/hooks; default export only for pages.

---

## 14. Standard recipe: add a new page (checklist)

1. **Endpoint:** confirm the backend contract (Swagger + a real request). Do not guess shapes.
2. `types/<topic>.types.ts` - request/response/row types.
3. `rest/service/<topic>/<topic>.service.ts` - endpoint functions using `http`.
4. `rest/query/<topic>/<topic>.query.ts` - keys + `useQuery`/`useMutation` hooks (`enabled: authReady`).
5. `constants/<topic>/<topic>.constants.ts` - columns defaults, limits, storage keys.
6. `validate/<topic>/<form>.zod.ts` - if there is a form.
7. `locales/{uz,ru,uz_cryl}.json` - new topic with identical keys in all three.
8. `features/<page>/<Page>.tsx` (+ sub-components) built from `Base*` components, one content container.
9. `pages/<module>/<page-key>.tsx` (thin, `getLayout`) **and** the `src/pages/<module>/<page-key>.tsx` one-line re-export.
10. Make sure the page key exists in the backend menu (`/auth/me`) for the role, otherwise the route guard redirects away.
11. Verify: `npx tsc --noEmit -p .`, `npx eslint <touched paths>`, `npx prettier --check <touched paths>`, then open the page in the browser (desktop + 375px width) and check the console for errors.

### Minimal list page skeleton

```tsx
"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { BasePagination } from "@/component/base/pagination/BasePagination";
import { BaseTableSaved } from "@/component/base/table/BaseTableSaved";
import {
  ITEMS_COLUMNS_STORAGE_KEY,
  ITEMS_DEFAULT_COLUMNS,
  ITEMS_LIMIT_OPTIONS,
} from "@/constants/item/item.constants";
import { useItemsQuery } from "@/rest/query/item/item.query";

export function ItemsList() {
  const t = useTranslations("item");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const items = useItemsQuery({ page, limit });

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border bg-card">
      <BaseTableSaved
        storageKey={ITEMS_COLUMNS_STORAGE_KEY}
        defaults={ITEMS_DEFAULT_COLUMNS}
        columnsLabel={t("columnsSettings")}
        emptyLabel={t("empty")}
        rows={items.data?.items ?? []}
        getRowKey={(row) => row.id}
        columns={[
          { key: "name", header: t("columns.name"), toggleable: false, cell: (row) => row.name },
        ]}
      />
      <div className="shrink-0 border-t px-2 py-1">
        <BasePagination
          page={page}
          totalPages={items.data?.totalPages ?? 1}
          limit={limit}
          limitOptions={ITEMS_LIMIT_OPTIONS}
          limitLabel={t("pagination.limit")}
          previousLabel={t("pagination.previous")}
          nextLabel={t("pagination.next")}
          pageLabel={t("pagination.page")}
          onPageChange={setPage}
          onLimitChange={setLimit}
        />
      </div>
    </section>
  );
}
```

---

## 15. Backend contract conventions (what the frontend expects)

- REST JSON under `/api/v1`, NestJS-style. Auth: `POST /auth/signin`, `POST /auth/refresh`, `GET /auth/me`, bearer JWT.
- Lists are paginated: `?page=&limit=` and return `{ rows|items, total, page, limit, totalPages, hasNext, hasPrev }`. Max page size is 500 (`PAGINATION_MAX_LIMIT`).
- Names are localized objects `{ uz, ru, uz_cryl }`.
- Files are served from `/files/serve/<uuid>`.
- Errors are JSON with `message`; known messages are mapped to translations in `API_ERROR_MESSAGE_KEYS`.
- Swagger UI is at `<backend>/api/docs`, OpenAPI JSON at `<backend>/api-docs`. Swagger rarely describes response bodies, so inspect real responses before writing types.

---

## 16. Deployment

`Dockerfile`: `deps` (npm ci) -> `builder` (`npm run build`, receives `NEXT_PUBLIC_API_URL` as a build arg) -> `runner` (copies `.next/standalone`, `.next/static`, `public`, runs `node server.js` as non-root on port 3000). `docker-compose*.yaml` exist for dev/staging/prod. `API_PROXY_TARGET` is read by `next.config.ts` rewrites at runtime/build for the backend origin.

---

## Admin panel exceptions

- **Menu:** the admin panel menu is static (`constants/menu/menu.constants.ts`), not built from `/auth/me`. The panel is where modules, pages and permissions are created, so it cannot depend on them. This overrides the "menu is NEVER hardcoded" rule in section 6 for this project only.
- **Access:** only `SUPERADMIN` and `ADMIN` roles may sign in; broadcast notifications are `SUPERADMIN` only.
- **Dev port:** 3001 (the main app uses 3000).
- **Layout:** left sidebar (dark navy in both themes, `--sidebar*` variables) with modules as groups and pages as links; on small screens it opens as a drawer. The right side has a header (current module and page on the left; admin profile, theme, language on the right) above the content. This replaces the header tabs and sub-nav of section 6.
