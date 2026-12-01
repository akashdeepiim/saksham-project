# DriveEase Rentals

A high-fidelity, responsive, multi-page rental experience built with plain HTML, CSS, and JavaScript. It is ready for Vercel and has no database or client-side framework.

## Pages

- `index.html` — visual home page and quick vehicle search
- `fleet.html` — filterable fleet catalog and vehicle detail dialog
- `booking.html` — four-step booking flow with live pricing and confirmation
- `rental-terms.html` — plain-language policies and FAQ
- `contact.html` — enquiry form, support information, and location details

## Email flows

The Vercel function at `api/notify.js` uses Resend's Batch Email API to send two idempotent transactional emails per action:

- Booking: branded customer confirmation + admin booking confirmation
- Contact: branded customer acknowledgement + admin enquiry confirmation

If `RESEND_API_KEY` is missing, the UI runs in safe demo mode and no email is sent.

## Local preview

From this folder:

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

The static preview cannot execute the Vercel function, so email delivery stays in demo mode locally.

## Vercel deployment

1. Import this folder as a new Vercel project.
2. Leave the framework preset as **Other** and do not set a build command.
3. Add these environment variables using `.env.example` as the reference:

   - `RESEND_API_KEY` — Resend API key
   - `RESEND_FROM_EMAIL` — verified sender, for example `DriveEase Rentals <bookings@yourdomain.com>`
   - `RESEND_ADMIN_EMAIL` — internal recipient for every booking and enquiry; set to `saksham.singhal.28@gmail.com` in the provided configuration example
   - `DRIVEEASE_REPLY_TO` — optional support inbox used for customer replies
   - `PUBLIC_SITE_URL` — deployed URL used in email call-to-action links

4. Deploy, then submit one booking and one contact enquiry with test addresses.
5. Confirm that both the customer and team copies appear in the Resend logs.

Never add the real API key to source control. `.env` and Vercel's local metadata are ignored by `.gitignore`.

## Notes

- Prices and availability are demonstration data.
- No payment is collected.
- No reservation or enquiry data is stored after the request completes.
