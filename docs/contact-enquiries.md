# Contact enquiry delivery

Home's deferred contact section and `/contact` use `src/components/ContactSection`. Their shared hook calls `src/services/contactEnquiry.js`, which uses the installed `@emailjs/browser` SDK. The newsletter and career email links are outside this integration.

## Configuration

Copy `.env.example` to `.env` and set the three public EmailJS settings, then restart Vite. Production values must be present at build time. `.env` and environment variants are ignored by Git; `.env.example` contains placeholders. Vite exposes `VITE_` settings in browser bundles, so use only the EmailJS public key here. No private key is needed or supported.

The existing template receives exactly `firstName`, `lastName`, `email`, `phone`, `country` and `message`. Names, email and message are trimmed, phone is normalized to international format, and country is its English display name. Existing rules are preserved: names, valid phone, country and terms acceptance are required; email and message remain optional. Terms acceptance, country codes and honeypot values are not sent as template parameters.

The submit button and fields are disabled during delivery. Only successful responses reset the form. Errors retain the visitor's values and show a safe message without printing the provider response or personal details. Missing configuration displays an email alternative. Requests have an immediate in-memory duplicate guard and a 30-second cooldown after an attempted SDK request, including failures. The timestamp is shared through localStorage when available; memory protection remains if storage is unavailable. No personal details are stored there.

The offscreen honeypot rejects filled submissions. These browser controls are basic friction, can be bypassed by a determined client, and do not provide server-side rate limiting. No account allowlist, CAPTCHA, template or provider settings are changed.

## Automated verification (no real emails)

```sh
yarn test:contact
yarn test:contact:browser
yarn lint
yarn build
```

Browser tests create a temporary production build with fake EmailJS configuration, start an isolated preview server on port 5197 and use Chrome debugging on port 9257. The build and browser profile stay outside the repository. Fetch responses are mocked and EmailJS API traffic is independently blocked. The Home section's viewport observer is triggered by the test so form behavior is independent of headless scrolling; native deferred loading is included in the manual check. Chrome is expected at the standard Windows location; set `CHROME_PATH` to its executable if needed. Close other instances of this test if the ports are already in use.

Both Home and Contact Us are exercised for validation, loading/disabled controls, duplicate events, successful reset, exact template parameters, failed request preservation, cooldown after reload and honeypot rejection. Service tests also cover missing configuration, rate limits, offline errors and unavailable storage.

## Manual verification

1. Run `yarn dev`. Open Home, scroll to the contact form, then check `/contact` at desktop and mobile widths. Verify the layout is unchanged.
2. Submit empty fields, an invalid phone/email and unaccepted terms. Confirm field errors appear without an EmailJS request.
3. For a safe rehearsal, run `yarn test:contact:browser`; its mock does not deliver mail. Inspect successful-reset and failed-preservation assertions in the test output.
4. Check missing configuration with the three environment values temporarily empty, restart Vite, enter valid details and submit. Confirm the fallback message and retained values. Restore the values and restart Vite afterward.
5. **Only after explicit approval to send a real email:** enter valid details, leave the honeypot empty, accept terms and submit once. Confirm one EmailJS request with the six template variables, loading feedback, successful reset and receipt in the configured mailbox. For a failed-request rehearsal, browser offline mode should retain the fields and show the error. Wait at least 30 seconds before retrying.

Automated checks do not verify mailbox receipt, provider quotas, account permissions or template delivery configuration. Those require the approved live check in step 5.
