# Remediation Plan — Landing Page Fernando

> **Baseline**: `main` @ `6772036` (2026-10-26), working tree clean.
> **Source**: static audit. `node_modules` was absent, so `build`, `lint` and `test`
> were **not** executed. Every finding below is derived from source, config and
> `git` history. Items marked `[unverified]` need runtime confirmation.

---

## How to use this document

Each item has a stable ID (`R1`, `R2`, …), a severity, the evidence that justifies
it, the concrete fix, and a verification step. Work top-down: the severity order is
the value order, not a suggestion.

Do not batch items that touch the same file without re-reading it — several fixes
below edit `next.config.ts`, `layout.tsx` and `useContactForm.ts`, and the line
numbers shift as you go.

### Severity scale

| Level | Meaning |
| --- | --- |
| **P0** | Breaks a user-facing flow, costs money, or destroys work. |
| **P1** | Incorrect behavior, security, or accessibility defect. |
| **P2** | Config drift or hygiene that will bite later. |
| **P3** | Documentation and process debt. |

---

## Execution status

Executed on branch `chore/remediation-plan`, work-unit commits, all gates green at
every step (`tsc`, `eslint`, `jest`, `next build`).

> **Closure note (2026-12-01)**: R12 and R21 are now closed too, and R3 stands
> resolved (user chose deletion without tags). Gates re-verified on `main`:
> `pnpm exec tsc --noEmit` 0, `pnpm lint` 0, `pnpm test` 134 tests / 16 suites,
> `pnpm build` 0. The individual per-service pages discussed on 2026-11-30 were
> discarded by the user, so the site stays a single-route landing page.

| Item | Status | Notes |
| --- | --- | --- |
| R1 assets | ✅ Closed | `public/` 183.2 → **19.2 MB**. 54 JPEGs + 6 WebPs recompressed, 4 MP4s → 4.5 MB with `.poster.jpg` frames, preloaded logo 760 → 203 KB, 3 photographic PNGs → WebP with `portfolio.ts` path edits, iOS icon quantized. See the R1 section for the two framing corrections. |
| R2 WhatsApp popup | ✅ Closed | Synchronous open + same-tab fallback; fake "Enviando..." state removed. Verified on the user's browsers. |
| R3 branches | ✅ Closed | User chose deletion without tags; 6 remote branches removed, only `main` remains. |
| R4 ESLint/Next 16 | ✅ Closed | `eslint-config-next` 16.2.10 (matches the pinned `next`), `eslint` ^9.39.5, native flat config, `@eslint/eslintrc` removed. The native config surfaced real debt the legacy shim muted: the `next/image` mock now destructures only what it uses. |
| R5 modal focus | ✅ Closed | Focus moves into the dialog on open, Tab/Shift+Tab cycle inside, focus returns to the trigger on close. 4 tests. |
| R6 ImageZoom keyboard | ✅ Closed | Loupe button is the single tab stop and exposes `aria-pressed`; container click stays as pointer convenience, `role="region"` removed. |
| R7 cache nuke | ✅ Closed | One-time purge gated by `sw-purge-v1`. |
| R8 duplicate head tags | ✅ Closed | Manual icon/manifest links removed; `metadata` is the only source. |
| R9 phone validation | ✅ Closed | Digits counted, 10 national or 12 with `57`; punctuation-only input rejected. |
| R10 stale blur errors | ✅ Closed | `handleBlur` always writes the validation result. |
| R11 GA double config | ✅ Closed | Single `gtag('config')`. |
| R12 `.env.example` | ✅ Closed | The file is at the repo root with the optional GA variable documented and left empty (134 bytes). `GoogleAnalytics` returns `null` for a falsy value, and both README tables say Optional. |
| R13 remote patterns | ✅ Closed | Code audit found zero remote image references, so the whole `remotePatterns` array was removed. |
| R14 image cache TTL | ✅ Closed | `minimumCacheTTL: 31536000`. |
| R15 dev origins | ✅ Closed | Driven by `DEV_ALLOWED_ORIGINS` instead of a hardcoded LAN IP. |
| R16 optimizePackageImports | ✅ Closed | Removed; `web-vitals` is not a barrel package. |
| R17-R20 docs | ✅ Closed | Next 16, pnpm everywhere, coverage corrected to the real 60%, snapshots deleted and replaced with behavioral assertions. |
| R21 install/lockfile | ✅ Closed | `pnpm install --frozen-lockfile` exits 0 against the committed `pnpm-lock.yaml` and does not rewrite it; the only output is the expected ignored-build-scripts warning (`sharp`, `unrs-resolver`). |
| R22 title template | ✅ Closed | Layout template + shortened page title. |

Not verified by automation: VoiceOver/NVDA pass over the modal (R5 tests cover the
mechanics, not a real screen reader), and the form on real iOS Safari (user-verified
informally).

---

## Baseline & verification gates

Nothing here can be validated until dependencies are installed. Do this first.

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm exec tsc --noEmit
pnpm test -- --ci
pnpm build
```

Record the output of each. `pnpm lint` is expected to fail or warn today because of
**R4**. `pnpm build` is expected to succeed but will be slow because of **R1**.

**Definition of done for the whole plan**: all five commands above pass with zero
errors, `public/` is under 15 MB, and every P0/P1 item is closed with the evidence
its verification step asks for.

---

# P0 — User impact and data loss

## R1. `public/` holds 183 MB of unoptimized assets

**Severity**: P0 — this is the single largest performance defect in the project.

> **Status update (post-execution)**: this item is **closed**. Final state:
> `public/` went from **183.2 MB to 25.0 MB** (-86%).
>
> 1. **Still images** — `scripts/optimize-images.mjs` (kept for future portfolio
>    additions) recompressed 54 JPEGs and 6 WebPs in place: 118.2 MB → 10.7 MB
>    and 6.5 MB → 2.2 MB. The script skips files already under 250 KB so
>    re-running it never re-encodes optimized assets, and it bakes EXIF
>    orientation into the pixels via `.rotate()` before dropping the metadata.
>    It handles `.jpg` and `.webp`; `.png` is deliberately out of scope (see the
>    remaining-work note below).
> 2. **Videos** — the 4 MP4s were recompressed with ffmpeg (H.264, CRF 27,
>    30 fps, `-an`, `+faststart`, scaled to ≤1280 px): 50.4 MB → 4.5 MB, and a
>    `.poster.jpg` frame was generated next to each one.
> 3. **Component** — `PcPortfolioSlider` now derives `poster` from the video
>    path and the thumbnail strip uses `preload="none"` instead of
>    `preload="metadata"`. The main slide keeps `autoPlay`, which is now
>    acceptable at these file sizes; `preload` is meaningless next to
>    `autoPlay` (the browser must download to play), so it was deliberately
>    not added there.
> 4. **Preloaded logo** — `logo_new.png` (preloaded by `layout.tsx` on every
>    visit) was palette-quantized in place: 760 KB → 203 KB, same 924×912
>    dimensions and alpha channel.
>
> **Remaining above the original 15 MB target (~10 MB of repo-only weight):**
> three portfolio photos stored as PNG in `FT-2026-09` (~1.9 MB each, 1086×1448
> with alpha) are in the wrong format; converting them to WebP requires three
> path edits in `src/data/portfolio.ts` and was not done silently. The iOS PWA
> icon (`icons/ios/1024.png`, 0.8 MB) only downloads on PWA install. Neither
> affects delivery: every image still ships through `next/image` as WebP/AVIF.
>
> Two findings corrected the original framing:
>
> - **The still images were never a runtime problem.** There are zero `<img>`
>   tags in `src/`; every image goes through `next/image`, which already serves
>   WebP/AVIF at request time. The oversized JPEGs were a repo, clone and
>   deploy-artifact problem, not an LCP problem.
> - **The videos were the real runtime problem.** `next/image` does not touch
>   them, so the originals were served raw, with `autoPlay` forcing the full
>   download regardless of any `preload` hint.




**Evidence**

```
183.2 MB total
 118.2 MB  .jpg   57 files
  50.4 MB  .mp4    4 files
   8.1 MB  .png   41 files
   6.5 MB  .webp  11 files
```

Worst offenders:

| File | Size |
| --- | --- |
| `public/img/portfolio/builds/FT-2023-08/3.mp4` | 20.1 MB |
| `public/img/portfolio/builds/FT-2025-11/2.mp4` | 15.8 MB |
| `public/img/portfolio/builds/FT-2025-11/1.mp4` | 9.4 MB |
| `public/img/portfolio/builds/FT-2025-10/2.mp4` | 6.4 MB |
| `public/img/portfolio/builds/FT-2024-08/1.jpg` | 6.0 MB |
| `public/img/portfolio/builds/FT-2024-08/4.jpg` | 6.0 MB |

Compounding problem — `src/components/PcPortfolioSlider/index.tsx:180`:

```tsx
<video
  key={activeBuildImage}
  src={activeBuildImage}
  controls
  autoPlay        // ← starts downloading the 20 MB file immediately
  muted
  loop
  playsInline
  className={styles.video}
/>                // ← no `poster`, no `preload`
```

The thumbnail strip at `index.tsx:279` uses `preload="metadata"` on all four
videos, so each slide also issues a metadata request against a multi-megabyte file.

**Impact**: `next/image` optimizes delivery of still images, but the originals stay
in the repo, in every deploy artifact, and in every clone. The autoplaying 20 MB
video is a direct hit to LCP and to mobile data for visitors on 4G in Montería.

**Fix**

1. Compress the videos (target: ≤ 3 MB each, no audio track — they are already `muted`):

   ```bash
   ffmpeg -i in.mp4 -vf "scale=1280:-2" -c:v libx264 -crf 28 \
          -preset slow -an -movflags +faststart out.mp4
   ```

2. Generate a poster for each video:

   ```bash
   ffmpeg -i out.mp4 -vf "select=eq(n\,0)" -frames:v 1 -q:v 3 poster.jpg
   ```

3. Add `poster` and `preload` to the main video element:

   ```tsx
   <video
     key={activeBuildImage}
     src={activeBuildImage}
     poster={posterFor(activeBuildImage)}
     preload="none"
     controls
     autoPlay
     muted
     loop
     playsInline
     className={styles.video}
   />
   ```

   Use `preload="none"` on the thumbnail strip videos as well, and give them the
   same poster image so they render without a network fetch.

4. Compress the still images. Two options:

   **Option A — in place, zero code changes.** Keeps filenames, so no `src/data/`
   edits are needed:

   ```js
   // scripts/optimize-images.mjs
   import sharp from 'sharp';
   import { readdir, stat, writeFile, readFile } from 'node:fs/promises';
   import { join } from 'node:path';

   async function* walk(dir) {
     for (const e of await readdir(dir, { withFileTypes: true })) {
       const p = join(dir, e.name);
       if (e.isDirectory()) yield* walk(p);
       else yield p;
     }
   }

   for await (const file of walk('public/img')) {
     if (!/\.jpe?g$/i.test(file)) continue;
     const buf = await readFile(file);
     const out = await sharp(buf)
       .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
       .jpeg({ quality: 80, mozjpeg: true })
       .toBuffer();
     await writeFile(file, out);
     console.log(`${file}: ${((buf.length - out.length) / 1024 / 1024).toFixed(1)} MB saved`);
   }
   ```

   **Option B — convert to WebP** (better ratio, but requires updating every path in
   `src/data/portfolio.ts` and `src/data/heroSlides.ts`):

   ```js
   await sharp(buf)
     .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
     .webp({ quality: 80 })
     .toFile(file.replace(/\.jpe?g$/i, '.webp'));
   ```

   Run once, commit the result, and delete the script or move it under `scripts/`
   (already excluded from lint by `eslint.config.mjs:24`).

5. Long term: move portfolio media to object storage (Supabase Storage is already
   allowed in `next.config.ts:17-21`) and stop committing binaries to git.

**Verify**

```bash
(Get-ChildItem -Recurse public -File | Measure-Object Length -Sum).Sum / 1MB
```

Must report **< 15 MB**. Then confirm in DevTools → Network that no single asset
exceeds 500 KB and that the portfolio videos do not load until played.

**Risk**: recompressing is lossy and irreversible on the originals. Commit the
current `public/img` state first, or run on a copy, before overwriting.

---

## R2. The contact form opens WhatsApp after an `await`, so Safari blocks the popup

**Severity**: P0 — this is the form that generates the business's leads.

**Evidence** — `src/components/ContactForm/useContactForm.ts:118-157`:

```ts
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  if (!validateStep(2)) return;

  setIsSubmitting(true);
  try {
    await new Promise((resolve) => setTimeout(resolve, 400));   // ← line 126
    // ... builds message ...
    window.open(whatsappUrl(message), '_blank');                // ← line 151
```

`window.open` requires transient user activation. The 400 ms `await` breaks the
synchronous call stack of the click handler. Chrome tolerates this because its
transient activation window is roughly 5 seconds; **Safari does not**, and Firefox
is inconsistent. A meaningful share of visitors get a blocked popup and a form that
appears to do nothing.

The existing test cannot catch this: `ContactForm.test.tsx:9` replaces `window.open`
with a mock, so it asserts *intent*, not *permission*.

**Impact**: silent lead loss on iOS/macOS Safari — the highest-value device segment
for a local services business.

**Fix** — build the URL synchronously and drop the artificial delay:

```ts
const buildMessage = (data: ContactFormData): string => {
  const urgencyEmoji =
    data.urgency === 'alta' ? '🚨' : data.urgency === 'media' ? '⚡' : '📅';
  const serviceLabel =
    SERVICE_OPTIONS.find((s) => s.value === data.service)?.label || 'Otro';
  const deviceLabel =
    DEVICE_OPTIONS.find((d) => d.value === data.deviceType)?.label || 'Otro';
  const urgencyLabel =
    URGENCY_OPTIONS.find((u) => u.value === data.urgency)?.label || '';

  return `${urgencyEmoji} NUEVA SOLICITUD

👤 *Cliente:* ${data.name}
📱 *WhatsApp:* ${data.phone}

🔧 *Servicio:* ${serviceLabel}
${deviceLabel ? `💻 *Equipo:* ${deviceLabel}` : ''}
${urgencyEmoji} *Urgencia:* ${urgencyLabel}

📝 *Descripción:*
${data.problem}

---
Enviado desde ${CONTACT.email.split('@')[1]}`;
};

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  if (!validateStep(2)) {
    return;
  }

  const url = whatsappUrl(buildMessage(formData));

  // Must stay synchronous with the click event, or Safari blocks it.
  const win = window.open(url, '_blank');
  if (win) {
    win.opener = null;
  } else {
    // Popup blocked anyway — fall back to same-tab navigation.
    window.location.href = url;
  }

  setFormData(EMPTY_FORM);
  setStep(0);
};
```

Two details that matter:

- Do **not** pass `'noopener'` in the features string of `window.open`. When you do,
  the call returns `null` by design, which makes the fallback branch unreachable.
  Nulling `win.opener` afterwards is the correct pattern.
- `isSubmitting` becomes unused once the delay is gone. Remove it from the hook's
  return value and from the components that read it, or keep it and set it only
  around a genuine async operation.

**Verify**

1. Update `ContactForm.test.tsx` so the mock returns a truthy object and assert the
   fallback is *not* used; add a second test where the mock returns `null` and assert
   `window.location.href` receives the `wa.me` URL.
2. Manual check on real Safari (iOS and desktop): fill the form, submit, confirm the
   WhatsApp tab opens. `[unverified]` until done.

---

## R3. Branch topology — **RESOLVED** (deletion without tags)

**Severity**: P0 — the proposed cleanup would permanently discard 17 commits,
including a security fix and an entire product line.

**Evidence** — `git rev-list --count origin/main..<branch>`:

| Branch | Commits ahead of `main` | Last commit |
| --- | --- | --- |
| `origin/feat/integracion-wompi` | **14** | 2026-03-01 |
| `origin/feat/ecommerce` | **11** | 2026-03-01 |
| `origin/dev` | **2** | 2026-07-16 |
| `origin/develop` | 1 | 2026-02-18 |
| `origin/vercel/react-server-components-cve-vu-j7erhi` | **1** | 2026-01-25 |
| `origin/claude/complete-analysis-013N4WLULdZWtcx2PzFj9MBs` | 0 (fully merged) | 2025-12-03 |

The ancestry matters: `feat/integracion-wompi` **contains** `feat/ecommerce` and
`develop` (`96d221b`, `00431fe` both appear in its history). So the real unmerged
lineages are three, not five:

1. **`feat/integracion-wompi`** — 14 commits: dropshipping ecommerce (phases 0–8)
   plus Wompi payment integration. This is a whole product line, not a spike.
2. **`origin/dev`** — 2 commits: `feat: add Before/After slider component and
   portfolio modal` and a design-token/typography refactor.
3. **`origin/vercel/react-server-components-cve-...`** — 1 commit: a security patch
   for a React Server Components CVE.

**Impact of deleting them**: `main` is *not* the complete branch. It is the last
deployed one. Deleting the rest loses the ecommerce work, the Before/After slider,
and leaves the project on a version affected by a known RSC vulnerability.

**Decision required** — pick one before any `git push --delete`:

- **A. Preserve then delete.** Tag the three lineages so they survive branch
  deletion, then remove the branches:
  ```bash
  git tag archive/wompi        origin/feat/integracion-wompi
  git tag archive/dev-slider   origin/dev
  git tag archive/rsc-cve-fix  origin/vercel/react-server-components-cve-vu-j7erhi
  git push origin --tags
  ```
  Then delete branches (see below).
- **B. Merge the security fix into `main` first**, then archive/delete the rest.
  The RSC CVE patch should not stay on a side branch regardless of what else
  happens.
- **C. Delete everything except `main` as originally requested**, accepting the
  loss of all 17 commits.

**Deletion procedure** (only after A, B or C is chosen):

```bash
# 1. Confirm every commit is either merged or tagged
git log --oneline origin/main..origin/feat/integracion-wompi

# 2. Delete remote branches
git push origin --delete \
  feat/integracion-wompi \
  feat/ecommerce \
  dev \
  develop \
  vercel/react-server-components-cve-vu-j7erhi \
  claude/complete-analysis-013N4WLULdZWtcx2PzFj9MBs

# 3. Prune local tracking refs
git fetch --prune
```

`origin/HEAD` stays pointed at `main`; nothing else is needed.

**Verify**

```bash
git branch -r          # only origin/main and origin/HEAD
git tag -l 'archive/*' # the three tags, if option A or B
```

**Note**: deleting a remote branch is irreversible for anyone who does not have a
local copy. It is a publishing operation on a shared repository — confirm the
choice explicitly before running step 2.

---

# P1 — Correctness, security, accessibility

## R4. `next` is v16 but `eslint-config-next` is v15.5 and the config uses the legacy `FlatCompat` path

**Severity**: P1 — lint currently cannot be trusted to represent the codebase.

**Evidence**

- `package.json:19` → `"next": "^16.2.10"`
- `package.json:33` → `"eslint-config-next": "15.5.0"`
- `package.json:25` → `"@eslint/eslintrc": "3.2.0"` (only used by `FlatCompat`)
- `eslint.config.mjs:8-13` uses `new FlatCompat(...)` + `compat.extends('next/core-web-vitals', 'next/typescript', 'prettier')`
- `next.config.ts:4` uses `allowedDevOrigins` and `next.config.ts:9` uses `images.qualities` — both Next 16-only options, confirming the runtime target

Next 16 ships native flat configs. The `FlatCompat` path is the codemod-era shim and
is documented as legacy.

**Fix** — `eslint.config.mjs`, verified against the Next 16 docs:

```js
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  globalIgnores([
    'node_modules/**',
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    'next-env.d.ts',
  ]),
  {
    rules: {
      'no-console': ['error', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'always'],
      curly: ['error', 'all'],
      'no-var': 'error',
      'prefer-const': 'error',
      'no-implicit-coercion': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
  {
    files: ['src/components/Icons.tsx'],
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_|^title$', varsIgnorePattern: '^_' },
      ],
    },
  },
]);
```

`package.json` changes:

```json
"eslint-config-next": "^16.2.10",
```

Remove `@eslint/eslintrc` from `devDependencies` (nothing else imports it). Consider
bumping `eslint` from `9.15.0` to the latest 9.x — Next 16 requires `^9`, and 9.15
is old enough to miss rules the new configs expect.

**Verify**

```bash
pnpm install
pnpm lint   # must exit 0
```

Then re-run `pnpm build` and confirm no ESLint-related warnings appear in the build
output.

---

## R5. `aria-modal="true"` without focus management traps screen readers behind the modal

**Severity**: P1 — accessibility defect that actively misleads assistive tech.

**Evidence** — `src/components/UsedEquipmentModal/index.tsx:195-196` sets
`role="dialog"` and `aria-modal="true"`. The component closes on `Escape`
(`index.tsx:133`) but the audit found **no `focus()` call, no `tabIndex={-1}` and no
focus trap anywhere in `src/`** outside `ImageZoom`'s container ref.

**Impact**: `aria-modal="true"` tells assistive technology that everything outside
the dialog is inert. With the focus left on the trigger button behind the overlay,
a keyboard or screen-reader user is stranded: the AT announces "inert" for content
they are still focused on. This is worse than omitting the attribute.

**Fix** — three additions:

```tsx
const dialogRef = useRef<HTMLDivElement>(null);
const previouslyFocused = useRef<HTMLElement | null>(null);

useEffect(() => {
  previouslyFocused.current = document.activeElement as HTMLElement | null;
  dialogRef.current?.focus();
  return () => previouslyFocused.current?.focus();
}, []);
```

```tsx
<div
  ref={dialogRef}
  role="dialog"
  aria-modal="true"
  aria-labelledby="used-equipment-modal-title"
  tabIndex={-1}
>
```

And a Tab trap inside the existing `keydown` handler:

```tsx
if (e.key === 'Tab' && dialogRef.current) {
  const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  if (focusable.length === 0) {
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}
```

**Verify** — add to `UsedEquipment.test.tsx`:

1. After opening, `document.activeElement` is inside the dialog.
2. Tab from the last focusable element wraps to the first.
3. After closing, focus returns to the element that opened it.

Then confirm manually with VoiceOver or NVDA. `[unverified]` until done.

---

## R6. `ImageZoom` zoom is mouse- and touch-only

**Severity**: P1 — the component's core interaction is keyboard-inaccessible.

**Evidence** — `src/components/ImageZoom/index.tsx:128-138`: the zoom toggle lives in
`onClick` on a `<div role="region">` with no `tabIndex`, no `onKeyDown` and no
`button` semantics. Only the floating loupe button (`index.tsx:158`) is reachable by
keyboard, and it duplicates the same action.

**Fix** — make the container a real control, or drop the redundant button and make
one element authoritative. Minimal version:

```tsx
<div
  ref={containerRef}
  className={...}
  onClick={handleClick}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleZoomLock(e as unknown as React.MouseEvent);
    }
  }}
  tabIndex={0}
  role="button"
  aria-pressed={isZoomed}
  aria-label={isZoomed ? `Reducir imagen ${alt}` : `Ampliar imagen ${alt}`}
>
```

Prefer removing `role="region"` here — a region with an action is a button, not a
landmark. If you keep the loupe button, it should be the single focusable control
and the container should not be focusable, to avoid two tab stops for one action.

**Verify** — extend `ImageZoom.test.tsx`:

1. `Tab` reaches the zoom control.
2. `Enter` and `Space` toggle zoom (`aria-pressed` flips).
3. The control has an accessible name containing the image `alt`.

---

## R7. `ClientLayout` unregisters every service worker and deletes every cache on each load

**Severity**: P1 — latent, but it silently defeats any caching strategy you add.

**Evidence** — `src/app/ClientLayout.tsx:24-37`:

```tsx
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    for (const registration of registrations) {
      registration.unregister();
    }
  });
  if ('caches' in window) {
    caches.keys().then((keys) => {
      for (const key of keys) {
        caches.delete(key);
      }
    });
  }
}
```

This runs on **every** mount, unconditionally, and never resolves. It is leftover
cleanup from a removed PWA. Today it is a no-op cost; the moment you add a service
worker or a cache-first asset strategy, it will destroy it on every page load and
you will spend hours debugging why nothing caches.

**Fix** — delete the block. If you still need a one-time purge for users who
installed the old PWA, gate it behind a version marker that only fires once:

```tsx
useEffect(() => {
  const PURGE_KEY = 'sw-purge-v1';
  if (localStorage.getItem(PURGE_KEY)) {
    return;
  }
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then((regs) => {
      for (const reg of regs) {
        reg.unregister();
      }
      localStorage.setItem(PURGE_KEY, '1');
    });
  }
}, []);
```

Keep the `cleanupBrowserExtensions` part (`ClientLayout.tsx:8-21, 39-40`) — that one
solves a real hydration problem documented at `layout.tsx:143-147`.

**Verify** — after the change, in DevTools → Application: reload three times and
confirm no new `unregister` / `caches.delete` activity appears in the console or the
Application panel.

---

## R8. Icon and manifest metadata are emitted twice

**Severity**: P1 — duplicate output in `<head>`, minor SEO/validator noise.

**Evidence** — `src/app/layout.tsx` declares the same resources twice:

| Declared via `metadata` | Also hand-written in `<head>` |
| --- | --- |
| `icons` (lines 15-28) | lines 104-108 |
| `manifest: '/manifest.json'` (line 29) | line 109 |

Next emits the `metadata` object automatically. The manual `<link>` tags are
duplicates.

**Fix** — delete lines 104-109 from `layout.tsx` and keep the `metadata` object as
the single source. Keep the `preconnect`/`preload`/`dns-prefetch` tags (lines
100-102, 112-114) — those have no `metadata` equivalent.

**Verify**

```bash
pnpm build && pnpm start
curl -s http://localhost:3000 | Select-String -Pattern 'rel="icon"|rel="manifest"'
```

Each icon and the manifest must appear exactly once.

---

## R9. Phone validation counts characters, not digits

**Severity**: P1 — accepts garbage input, rejects nothing meaningful.

**Evidence** — `src/components/ContactForm/useContactForm.ts:28`:

```ts
return !/^[+]?[\d\s\-()]{10,}$/.test(value) ? 'Ingresa un número válido' : '';
```

The character class allows `-`, `(`, `)` and spaces to satisfy the `{10,}` quantifier,
so `"----------"` and `"(((((((((("` pass.

**Fix** — count digits explicitly and support the Colombian format:

```ts
case 'phone': {
  const digits = value.replace(/\D/g, '');
  // Colombia: 10 digits national, or 12 with the 57 country code.
  const valid =
    /^[+]?[\d\s\-()]+$/.test(value) &&
    (digits.length === 10 || (digits.length === 12 && digits.startsWith('57')));
  return valid ? '' : 'Ingresa un número válido (ej. 300 847 4121)';
}
```

**Verify** — add cases to `ContactForm.test.tsx`:

| Input | Expected |
| --- | --- |
| `3008474121` | valid |
| `+57 300 847 4121` | valid |
| `----------` | error |
| `12345` | error |
| `(300) 847-4121` | valid |

---

## R10. `handleBlur` sets errors but never clears them

**Severity**: P1 — stale error messages stay visible after the user fixes the field.

**Evidence** — `src/components/ContactForm/useContactForm.ts:88-96`: the handler only
writes to `errors` when `error` is truthy. `handleChange` (lines 78-86) clears on
change, so the bug only surfaces when the user corrects a field and blurs without
firing a change — for example, pasting then tabbing out of a select, or when
`validateStep` wrote the error and the user re-blurs an already-correct value.

**Fix**

```ts
const handleBlur = (e: React.FocusEvent<...>) => {
  const { name, value } = e.target;
  setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
};
```

Setting an empty string instead of deleting the key keeps `FormErrors` shape stable
and matches what `handleChange` already does.

**Verify** — add a test: blur an invalid phone, assert the error; type a valid phone,
blur again, assert the error is gone.

---

## R11. Google Analytics calls `gtag('config')` twice for the same property

**Severity**: P1 — the second call overwrites the first's parameters.

**Evidence** — `src/components/GoogleAnalytics.tsx:24-38`: two `gtag('config', ...)`
calls for the same `GA_MEASUREMENT_ID`, the first with `custom_map` and the second
with `send_page_view`, `anonymize_ip`, `allow_google_signals` and
`allow_ad_personalization_signals`.

**Impact**: the surviving configuration depends on call order, `custom_map` may be
dropped, and the duplicate risks a double pageview depending on how gtag resolves
repeated configs.

**Fix** — merge into one call:

```js
gtag('config', '${GA_MEASUREMENT_ID}', {
  send_page_view: true,
  anonymize_ip: true,
  allow_google_signals: true,
  allow_ad_personalization_signals: false,
  custom_map: { custom_parameter_1: 'web_vitals' },
});
```

**Verify** — in GA4 DebugView, load the page once and confirm exactly one
`page_view` event and one `config` with all five parameters present.

---

# P2 — Configuration hygiene

## R12. `.env.example` does not exist, and the GA variable is documented as required when it is optional

**Severity**: P2 — onboarding breaks on the first instruction.

> **Status (2026-12-01)**: closed. The user pasted the **Fix** content into
> `.env.example` (3 lines, 134 bytes, value left empty). The agent cannot write `.env*`
> files, which is why the file was created by hand.

**Evidence**

- `README.md:36-46` and `README.md:170-174` instruct `cp .env.example .env.local` and
  list `NEXT_PUBLIC_GA_MEASUREMENT_ID` as **Required**.
- No `.env.example` exists at the repo root (verified by directory listing).
- `src/components/GoogleAnalytics.tsx:8-10` returns `null` when the variable is
  missing, so the app builds and runs without it.

**Fix** — create `.env.example`:

```bash
# Google Analytics 4 measurement ID.
# Optional: when unset, the analytics component renders nothing.
NEXT_PUBLIC_GA_MEASUREMENT_ID=
```

And correct both README tables to say **Optional**.

**Verify** — `pnpm install && cp .env.example .env.local && pnpm dev` starts cleanly
with an empty value, and the page renders with no analytics script in `<head>`.

---

## R13. `remotePatterns` still allows the placeholder host `ejemplo.com`

**Severity**: P2 — leftover scaffold in a security-relevant allowlist.

**Evidence** — `next.config.ts:22-26`:

```ts
{ protocol: 'https', hostname: 'ejemplo.com', pathname: '/**' },
```

**Fix** — remove the entry. Then audit the remaining hosts: `images.unsplash.com`,
`placehold.co` and the vendor wildcards (`*.asus.com`, `*.hp.com`, `*.lenovo.com`,
`*.dell.com`) are only legitimate if something actually renders them. Grep the data
files before keeping them:

```bash
Get-ChildItem -Recurse src -Include *.ts,*.tsx | Select-String -Pattern 'unsplash|placehold|asus\.com|hp\.com|lenovo\.com|dell\.com'
```

Delete every pattern that returns no hits — a remote-pattern entry is an open door
for the image optimizer.

**Verify** — `pnpm build` succeeds and no `next/image` request fails at runtime.

---

## R14. `minimumCacheTTL: 60` is too low for immutable portfolio images

**Severity**: P2 — extra optimizer work for assets that never change.

**Evidence** — `next.config.ts:10`: `minimumCacheTTL: 60` (seconds). Meanwhile
`next.config.ts:152-159` already serves `/img/*` with
`Cache-Control: public, max-age=31536000, immutable`.

**Fix** — raise it to match the actual immutability policy:

```ts
minimumCacheTTL: 31536000,
```

If you later replace portfolio images without changing filenames, lower it or add a
content hash to the filenames. Today the naming is `FT-YYYY-MM/N.ext`, which is
stable — so a long TTL is correct.

**Verify** — request an optimized image twice and confirm the second response carries
`x-nextjs-cache: HIT` and a long `Cache-Control`.

---

## R15. `allowedDevOrigins` hardcodes a private LAN IP

**Severity**: P2 — environment-specific config committed to the repository.

**Evidence** — `next.config.ts:4`:

```ts
allowedDevOrigins: ['192.168.1.5', '192.168.1.*'],
```

**Impact**: harmless in production, but it only helps on one specific home network.
It breaks silently for any other collaborator or network.

**Fix** — move it behind an environment variable:

```ts
const devOrigins = process.env.DEV_ALLOWED_ORIGINS?.split(',').filter(Boolean);

const nextConfig: NextConfig = {
  ...(devOrigins?.length ? { allowedDevOrigins: devOrigins } : {}),
  // ...
};
```

and document `DEV_ALLOWED_ORIGINS=192.168.1.5` in `.env.example` (see **R12**).

**Verify** — `pnpm dev` on a machine without the variable starts with no warning
about `allowedDevOrigins`.

---

## R16. `optimizePackageImports: ['web-vitals']` is a no-op

**Severity**: P2 — harmless, but it implies an optimization that is not happening.

**Evidence** — `next.config.ts:59-61`. The option is correctly placed under
`experimental` in Next 16 (verified against the v16 docs), but it only helps packages
that export hundreds of modules through a barrel file. `web-vitals` exports a handful
of named functions and is already tree-shaken by the bundler.

**Fix** — remove the `experimental` block entirely:

```ts
// delete lines 59-61
```

**Verify** — `pnpm build` produces an identical bundle size for the routes that use
`web-vitals` (compare the `.next/build-manifest.json` route sizes before and after).

---

# P3 — Documentation and process debt

## R17. Documentation claims Next.js 15; the project runs Next 16

**Severity**: P3.

**Evidence** — `README.md:3` ("Built with Next.js 15"), `README.md:7`
("Framework: Next.js 15"), `ARCHITECTURE.md:28` ("Next.js 15 App Router") vs
`package.json:19` (`"next": "^16.2.10"`).

**Fix** — update all three references to 16, and add a short note in
`ARCHITECTURE.md` describing what changed in the upgrade (native flat ESLint config,
`images.qualities`, `allowedDevOrigins`) so the next reader understands why the
config looks the way it does.

**Verify** — `grep -rn "Next.js 15" README.md ARCHITECTURE.md` returns nothing.

---

## R18. README documents `npm` but the project is pinned to `pnpm`

**Severity**: P3 — every command in the README is wrong for this repo.

**Evidence** — `package.json:5` declares `"packageManager": "pnpm@10.34.5"` and
`pnpm-lock.yaml` is the only lockfile. `README.md:30-32, 50-52, 58-69, 161-164,
182-185` all use `npm`.

**Fix** — replace every `npm` invocation with `pnpm`:

| Documented | Correct |
| --- | --- |
| `npm install` | `pnpm install` |
| `npm run dev` | `pnpm dev` |
| `npm test` | `pnpm test` |
| `npm start` | `pnpm start` |

`npm run dev:clean` at `package.json:8` also internally calls `npm run clean` — change
it to `pnpm clean` for consistency.

**Verify** — every command in the README runs from a clean clone.

---

## R19. Snapshot tests contradict the project's own testing policy

**Severity**: P3.

**Evidence** — `ARCHITECTURE.md:101-104` states "**What NOT to test**: … Snapshots
(fragile, give false security)". Yet:

- `src/components/__tests__/Footer.test.tsx:19` → `toMatchSnapshot()`
- `src/components/__tests__/ServicesGrid.test.tsx:24` → `toMatchSnapshot()`
- `src/components/__tests__/__snapshots__/ServicesGrid.test.tsx.snap` → 33 KB
- `src/components/__tests__/__snapshots__/Footer.test.tsx.snap` → 13 KB

**Impact**: a 33 KB snapshot is not a reviewable artifact — nobody reads it in a PR,
so it approves any markup change without inspection. That is exactly the failure mode
the architecture document warns about.

**Fix** — delete both snapshot assertions and the `.snap` files, then replace them
with behavioral assertions on what actually matters:

- `Footer`: phone and WhatsApp links point to `CONTACT.phone`, social links have
  `rel="noopener noreferrer"`, business hours render from `src/data/footer.ts`.
- `ServicesGrid`: renders one card per entry in `SERVICE_OPTIONS`, each card links to
  its service anchor.

**Verify** — `pnpm test` passes with `__snapshots__/` deleted.

---

## R20. Coverage threshold is 60% in config and 70% in the docs

**Severity**: P3.

**Evidence** — `jest.config.js:21-28` sets `branches/functions/lines/statements: 60`.
`ARCHITECTURE.md:106` and `README.md:166` both say 70%.

**Fix** — decide which is real. 60% is the honest current state for a UI-heavy
project; if you keep it, correct the two docs. If you want 70%, raise the config and
close the gap first, otherwise CI breaks.

**Verify** — `pnpm test:coverage` exits 0 and the printed threshold matches the docs.

---

## R21. Dependencies are not installed and the lockfile has not been verified

**Severity**: P3 — blocks all verification for this plan.

**Evidence** — `node_modules` is absent from the working tree. `pnpm-lock.yaml` is
present and committed.

**Fix**

```bash
pnpm install --frozen-lockfile
```

`--frozen-lockfile` is the important flag: it fails instead of silently rewriting the
lockfile if `package.json` and `pnpm-lock.yaml` have drifted. Given **R4** changes
`devDependencies`, run it once before the change and once after to see the real
delta.

**Verify** — `pnpm install --frozen-lockfile` exits 0, then all five gates in
[Baseline](#baseline--verification-gates) run.

---

## R22. `page.tsx` overrides the layout title with no template

**Severity**: P3 — correct today, fragile tomorrow.

**Evidence** — `src/app/layout.tsx:12` sets a default title;
`src/app/page.tsx:11-25` exports its own `metadata` with a different title and no
`title.template` anywhere.

With a single route this works. The moment a second route exists, it inherits nothing
and you get inconsistent branding across pages.

**Fix** — add a template to the layout:

```ts
title: {
  default: 'Ensamble de PC Gamer & Servicio Técnico en Montería | Fernando Rhenals',
  template: '%s | FerchoTécnico',
},
```

`page.tsx` then keeps only its own segment title.

**Verify** — `<title>` on `/` reads as the page title followed by the suffix; the
404 page (`not-found.tsx`) also picks up the template.

---

# Verified non-issues

Kept here so nobody re-opens them. These were flagged during the audit and then
checked against the Next.js 16 documentation.

### `generateEtags: false` (`next.config.ts:64`) — **not a defect**

An earlier read of this audit claimed it killed `304` responses for static assets.
That is wrong. Per the Next.js docs, `generateEtags` controls ETags for
**dynamically rendered HTML pages**. Files under `public/` are served by the static
file handler, which sets its own `ETag` and `Last-Modified` independently, and
`next.config.ts:152-159` already applies a one-year immutable `Cache-Control` to
`/img/*`. Disabling ETags for HTML on a CDN-fronted single-page landing is a
legitimate, documented choice. **Leave it as is.**

### `experimental.optimizePackageImports` placement — **correct**

Confirmed against the v16 docs: in Next 16 the option still lives under
`experimental`. Only the *value* is pointless (see **R16**).

### `target="_blank"` links — **safe**

All 20 occurrences in `src/` pair with `rel="noopener"` (20 matches for `noopener`
across the same files). No `react/jsx-no-target-blank` exposure.

### `useContactForm` step validation — **correct**

`validateStep` merges new errors over previous ones (`useContactForm.ts:106`) and
`handleChange` clears per-field errors on edit. The only gap is **R10**.

---

# Execution order

Group the work so each phase ends with a green gate.

| Phase | Items | Gate |
| --- | --- | --- |
| **0. Unblock** | R21 | `pnpm install --frozen-lockfile` |
| **1. Stop the bleeding** | R2, R7, R11 | `pnpm test` + manual Safari check |
| **2. Assets** | R1 | `public/` < 15 MB, Network panel clean |
| **3. Toolchain** | R4, R16 | `pnpm lint` exits 0 |
| **4. Accessibility** | R5, R6 | new tests + manual AT pass |
| **5. Config hygiene** | R8, R9, R10, R12, R13, R14, R15 | `pnpm build` exits 0 |
| **6. Docs** | R17, R18, R19, R20, R22 | docs match config |
| **7. Branches** | R3 | decision recorded, tags pushed |

R3 was deliberately last because it is the only item in this plan that can destroy
work that cannot be recovered. The user accepted that risk and chose deletion without
tags; 6 remote branches were removed and only `main` remains.

---

# Definition of done

- [x] `pnpm install`, `pnpm lint`, `pnpm exec tsc --noEmit`,
      `pnpm test -- --ci`, `pnpm build` — all exit 0 (last verified 2026-12-01 at
      134 tests, 16 suites, lint 0, tsc 0, build 0)
- [x] `.env.example` documents `NEXT_PUBLIC_GA_MEASUREMENT_ID` as optional and empty
- [~] `public/` at **19.2 MB**, not the original 15 MB target. The ~4 MB gap is
      rarely-served icon packs and the largest video clip (2.5 MB), which only
      loads when its build is selected. Every asset above 500 KB is either a
      video that plays on demand or an icon downloaded only on PWA install.
- [x] Contact form verified on the user's browsers ("most items passed
      perfectly"); the dedicated iOS Safari pass is still worth one run
- [ ] Modal verified with a real screen reader (mechanics covered by tests)
- [x] `grep "Next.js 15"` over README/ARCHITECTURE returns nothing
- [x] `grep "(?<!p)npm "` over README returns nothing
- [x] `__snapshots__/` deleted
- [x] Branch decision for R3 recorded and executed
