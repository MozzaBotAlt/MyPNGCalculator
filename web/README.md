This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## MRSM use and thresholds

The built-in grade bands and paper layouts are **editable examples**, not a nationally verified MRSM scale. MARA's official [MRSM education-system page](https://www.mara.gov.my/bm/pendidikan/mrsm/program-sistem-pendidikan-mrsm/) describes MRSM's STEM focus and education programmes; it does not publish one general PNG grade-threshold table. Check current assessment guidance with the student's own maktab/UPPM before relying on marks, paper weights, or credit hours. The [MyMRSM portal](https://mrsm.mara.gov.my/mymrsm/) is the official source for current admissions guidance. The linked UPPM PNG guide is specific to MRSM Semporna and should not be treated as a national standard.

The teacher/admin master page is available at `/master`. Saving changes requires the backend admin key. To load saved thresholds automatically in the student calculator, configure `NEXT_PUBLIC_GRADE_API_URL` in the web deployment with the backend's HTTPS base URL (for example, `https://your-api.example.com`). Without it, the calculator labels the built-in example scale.

This independent planning tool is for the MRSM community and is not an official MARA/MRSM service. It is designed and developed by MozzaBot.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
