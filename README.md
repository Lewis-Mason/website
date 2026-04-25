# 12 Trees Carpentry

Single-page marketing site for 12 Trees Carpentry, built with Next.js and Tailwind CSS.

## Getting started

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Add your Resend API key and the email addresses you want to use.
4. Start the development server with `npm run dev`.

## Resend setup

The enquiry form posts to `/api/contact`.

Required environment variables:

- `RESEND_API_KEY`
- `ENQUIRY_TO_EMAIL`
- `ENQUIRY_FROM_EMAIL`

`ENQUIRY_FROM_EMAIL` should use a verified sending domain in Resend, for example `enquiries@twelvetreescarpentry.com`.

## Brand references

Supporting brand documents live in `/docs`:

- `docs/brand-guidelines.md`
- `docs/content-reference.md`
# website
