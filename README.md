# Zoha Ahmed — Software Engineer Portfolio

Editorial-style portfolio website built with **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**, styled in an **Editorial Rose** light/dark palette.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Lint

```bash
npm run lint
npm run build
```

## Customization

All portfolio copy, links, projects, stack categories, achievements, and certifications live in a single file:

- `src/data/portfolio.ts`
  - Update `AGRIVISION_APK_URL` once your Android APK is hosted.
  - Add new projects to the `PROJECTS` array.
  - Update links, email, or phone inside `SITE_CONFIG`.

### Resume PDF

Replace `public/ZohaAhmed_SoftwareEngineer.pdf` with your final resume PDF (keeping the same filename) so the **Resume** button opens your latest version.

### Contact Form Endpoint

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORM_ENDPOINT` (e.g., Formspree or Web3Forms):

```env
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

When unset, the form automatically opens a pre-filled `mailto:ahmedzoha999@gmail.com` draft as a fallback.

## Deployment (Vercel)

```bash
npx vercel --prod
```

Or import `https://github.com/Zohaa-Ahmed/zoha-portfolio` directly on [vercel.com](https://vercel.com) for zero-config deployments on every push.
