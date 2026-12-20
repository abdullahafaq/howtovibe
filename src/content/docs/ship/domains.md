---
title: Domains
description: Buy a domain, understand DNS in plain words, point it at your host, and check HTTPS works.
sidebar:
  order: 5
---

A **domain** is the name people type, like `example.com`. Your host gives you a free address like `your-app.vercel.app`, but a domain looks professional and is yours to keep.

## Why it matters

Without a domain you are stuck on your host's address. With one, you can move hosts later and nobody's links break. The danger is the other direction: if you lose or forget to renew a domain, someone else can take it.

## DNS in plain words

**DNS** (Domain Name System) is the internet's phone book. It turns `example.com` into the place your app lives. You edit it by adding **records**:

| Record | What it does | Example use |
|---|---|---|
| A | Points a name to an IPv4 address | Root domain `example.com` to a server address |
| AAAA | Same, for an IPv6 address | Same, newer addresses |
| CNAME | Points a name to another name | `www.example.com` to `cname.vercel-dns.com` |
| TXT | Holds a text note | Proving you own the domain, email settings |
| MX | Says where email goes | Email for the domain |

You rarely invent these. Your host's dashboard tells you the exact record to add. Copy it exactly.

## Steps

1. **Buy the domain** from a registrar, such as Cloudflare Registrar, Namecheap or Porkbun. Prices vary by ending (`.com`, `.dev`) and renewals can cost more than year one, so check the renewal price. Use a strong password and two-step login on the registrar account.
2. **Turn on auto-renew.**
3. **Add the domain in your host.** In [Vercel](/howtovibe/ship/vercel/) it is Project Settings, Domains. In [Cloudflare](/howtovibe/ship/cloudflare/) it is your Worker's Settings, Domains and Routes.
4. **Add the DNS records** the host asks for, at your registrar or DNS provider. If your domain is on Cloudflare, add them in its DNS tab.
5. **Wait.** DNS changes can take a few minutes to a few hours to spread. This is normal.
6. **Check it.** In a terminal:

   ```bash
   nslookup example.com
   ```

   It should show an address. If the host's dashboard shows the domain as verified, you are done.

## HTTPS

**HTTPS** is the padlock. It means traffic between visitor and site is encrypted. Vercel and Cloudflare issue certificates for you for free, automatically, once DNS is correct. You do not buy one.

Check it:

- Open `https://your-domain` and look for the padlock.
- Try `http://your-domain`. It should redirect to `https`.
- Try both `example.com` and `www.example.com`. Pick one as the main and redirect the other.

## Common problems

| Problem | Likely cause |
|---|---|
| "Invalid configuration" in the host | A record is missing or has a typo. Compare it to what the host shows |
| Works on your phone, not your laptop | Old DNS is cached. Wait, or try another network |
| Padlock warning | Certificate is still being issued. Wait a few minutes after DNS works |
| Email stopped | You replaced MX records. Put them back |

## Done when

- Your domain opens your live app over `https`.
- Both root and `www` end up on one address.
- Auto-renew and two-step login are on at the registrar.

New words are in the [glossary](/howtovibe/reference/glossary/).

## Next

[Env vars in production](/howtovibe/ship/env-vars-in-production/)
