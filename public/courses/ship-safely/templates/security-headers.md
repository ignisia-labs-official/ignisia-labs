# Security headers worksheet

Security headers tell the browser to behave more safely. They do not fix a broken app, but they are cheap to add and they block common attacks. Roll them out in two passes: low-risk headers first, then the Content Security Policy (CSP) in report-only mode before enforcing it.

- Site URL:
- Host (for example Cloudflare Pages, Vercel, a Node server):
- Where headers are set (host config, edge worker, app middleware):
- Person checking:
- Date:

## 1. Header plan

Fill the "Our value" column for your app. Do not copy a value you have not tested.

| Header | Suggested starting value | Why it helps | Risk before you ship | Our value | Tested? |
|---|---|---|---|---|---|
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` | Tells browsers to use HTTPS for future requests. | Hard to undo after a long max-age. Only add `includeSubDomains` if every subdomain supports HTTPS. Start with a short max-age if unsure. | | |
| `X-Content-Type-Options` | `nosniff` | Stops the browser from guessing file types. Send with a correct `Content-Type` on every resource. | Low. Make sure static files are served with the right type. | | |
| `X-Frame-Options` | `DENY` (or `SAMEORIGIN` if you frame your own pages) | Blocks other sites from framing your pages. | Breaks intentional embeds or previews. | | |
| `Content-Security-Policy` | Start with `frame-ancestors 'none'` only, then add a full policy in report-only mode. | Restricts scripts, styles, images and frames. | A strict policy can break third-party scripts, inline styles, checkout widgets or analytics. `frame-ancestors` is ignored in a Report-Only policy, so keep `X-Frame-Options` until the policy is enforced. | | |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits URL details sent to other sites. | None for most sites. Check referral reporting if you rely on full URLs. | | |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | Turns off browser features your app does not use. | Breaks features you did not list, such as camera uploads or maps. | | |
| `Cross-Origin-Opener-Policy` | `same-origin` | Isolates your window from cross-origin windows. | Pop-up sign-in and payment flows may need testing. | | |
| `Cross-Origin-Resource-Policy` | `same-origin` for private resources; `cross-origin` for public files on a content delivery network. | Limits which sites can load your resources. | Can block fonts, images or scripts used by other sites. | | |

For a full CSP, prefer a strict policy based on nonces for server-rendered pages or hashes for static pages. Avoid `'unsafe-inline'` in `script-src` once you can. A simple policy shape to test is:

```http
Content-Security-Policy-Report-Only: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self'; object-src 'none'
```

`frame-ancestors` is ignored in a Report-Only policy. Keep `X-Frame-Options: DENY` in place, and add `frame-ancestors 'none'` only when you rename the policy to `Content-Security-Policy` and enforce it.

If you use hosted checkout, bot checks, fonts or analytics, add only the exact origins you need. Do not add a whole domain just to make an error go away. If a provider gives you a documented CSP snippet, use that.

## 2. Example header block

Many static hosts read a plain `_headers` file. The example below is a starting point for a simple app with no third-party scripts. Remove anything you do not use.

**Do not copy the HSTS line until every subdomain you include works over HTTPS.** HSTS is hard to undo after a long `max-age` is cached. Leave it out at first, or start with a short `max-age`, until HTTPS is ready on every subdomain.

```text
/*
  # HSTS: add only after every subdomain works over HTTPS; start with a short max-age if unsure.
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'
```

Notes:

- Check your host's documentation for how it sets headers and how it merges them with redirects.
- A CSP `frame-ancestors` directive and `X-Frame-Options` must be sent as HTTP headers, not in a meta tag.
- If your page uses inline scripts, either move them to files with hashes or nonces, or leave CSP for a later pass. Never weaken `script-src` to `'unsafe-inline'` just to finish the checklist.
- Start with `Content-Security-Policy-Report-Only` before replacing it with `Content-Security-Policy`.

## 3. Two-pass rollout

### Pass 1: low-risk headers

- [ ] Preview deploy has headers set.
- [ ] Main page, a static asset, an API JSON response and an error page are all checked.
- [ ] Sign-in, sign-up, checkout (if any) and email links still work.
- [ ] Header check command saved: `curl -I https://your-site.example/`

### Pass 2: CSP

- [ ] Report-only policy deployed for at least a full working day and across the main flows.
- [ ] Reports checked. Each blocked origin is understood.
- [ ] Legitimate scripts added by exact origin, hash or nonce.
- [ ] Enforcing header deployed on preview, then production.
- [ ] Browser console has no CSP errors in the main flows.

## 4. Evidence

Paste the real response headers from the live or preview URL. Remove cookies and tokens first.

```text
HTTP/2 200
content-type:
strict-transport-security:
x-content-type-options:
x-frame-options:
referrer-policy:
permissions-policy:
content-security-policy:
```

## 5. Sign-off

- Headers verified on: ___
- Flows tested after headers: ___
- Known breakage accepted and why: ___
- Next review date: ___
