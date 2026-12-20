# R N Public School website

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

Before going live: `npm run build`, then `npm start` to check the real build.

## Change the content

| What                                                                          | Where                                                                        |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Phone, WhatsApp, email, hours, notices, courses, facilities, faculty, gallery | `src/content/school.ts`                                                      |
| Photos                                                                        | `public/images` (keep the same file name, or change the path in `school.ts`) |
| Main photo, About photo, footer photo                                         | `Hero.tsx`, `About.tsx`, `Footer.tsx` in `src/components`                    |
| Colours                                                                       | top of `src/app/globals.css`                                                 |
| Crest                                                                         | `src/components/Crest.tsx` and `src/app/icon.svg`                            |

Add a `message` under `principal` in `school.ts` and the About section becomes the Principal's message. Add `name` and `photo` to a teacher to replace the subject symbol.

## Connect the admission form

Until one of these is set, the form tells parents that their enquiry was **not** sent.

1. **WhatsApp (quickest):** put the school's number in `whatsapp` in `school.ts`, digits only with 91 in front. The parent taps once more to send the filled-in message.
2. **Your own backend:** copy `.env.example` to `.env.local` and set `ENQUIRY_WEBHOOK_URL`. Each enquiry arrives as a JSON POST with `receivedAt`, `child`, `className`, `parent`, `mobile`, `email`, `currentSchool`, `question` and `consent`. Any 2xx reply counts as received. If both are set, the backend is used.

The API checks every field again on the server and has a simple spam trap. Add rate limiting (for example in Vercel Firewall or Cloudflare) if spam becomes a problem.

## Put it online

Push the folder to GitHub, import it in Vercel, and add `NEXT_PUBLIC_SITE_URL` and, if used, `ENQUIRY_WEBHOOK_URL` under Environment Variables. Any Node.js host also works with `npm run build` and `npm start`.

## Confirm with the school first

These were written for the design and are not confirmed facts:

- notices and their dates, the facilities list, subjects, departments and all section text
- "13 class levels" and "23 children per level", which assume LKG and UKG and exactly 300 students
- the crest, which is a placeholder
- every photo: free stock from Unsplash, not this school or its students. Get parents' permission before using photos of real students.

Fonts are in `src/fonts` under the SIL Open Font License (`LICENSES.txt`).
