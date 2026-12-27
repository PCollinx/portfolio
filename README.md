# Collins Paul, portfolio

Built with Next.js 15, React 19, TypeScript and Tailwind CSS 4.

The site is a small stack of paper. Each sheet is a page: `/`, `/work`, `/about` and `/contact`.

- Edit projects, jobs, skills and links in `lib/content.ts`. A project without an `image` shows a labelled placeholder.
- The paper components are in `components/paper`, and the colours are at the top of `app/globals.css`.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Use `npm run lint` and `npm run build` to check changes.

## Contact form

The form sends email through [Resend](https://resend.com). Set these in Vercel, and in `.env.local` to test on your computer:

| Variable | What it is |
| --- | --- |
| `RESEND_API_KEY` | Your Resend API key |
| `CONTACT_TO_EMAIL` | The address that receives the letters |
| `CONTACT_FROM_EMAIL` | Optional. A sender on a domain you have verified in Resend |

Without a verified domain, Resend only delivers to the email address of your own Resend account. If the form can't send, it tells the visitor and shows your email address.
