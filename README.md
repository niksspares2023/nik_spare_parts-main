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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Email (Resend)

All transactional email goes through `lib/resend.ts`. Resend's SDK resolves with
`{ data, error }` instead of throwing, so `sendEmail()` converts API errors into
real exceptions — a failed send can no longer look like a success.

Required env vars:

| Variable             | Meaning                                                                 |
| -------------------- | ----------------------------------------------------------------------- |
| `RESEND_API_KEY`     | API key from https://resend.com/api-keys                                 |
| `RESEND_FROM_EMAIL`  | Sender. Must be an address on a **verified** domain, e.g. `Nikspares <noreply@niksspares.com>` |
| `NEXT_PUBLIC_APP_URL`| Base URL used to build links inside emails                              |

`onboarding@resend.dev` is Resend's sandbox sender: it only delivers to the
Resend account owner and is rejected for every other recipient. Use it for
local tests only.

Check the setup at any time:

```bash
npm run resend:check            # show domain + DNS record status
npm run resend:check -- --verify  # re-check DNS after adding records
```

The script exits non-zero and explains what is wrong when mail cannot be sent.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
