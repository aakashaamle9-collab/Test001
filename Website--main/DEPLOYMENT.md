# Deployment Guide — Netlify

This project is a Vite React SPA with TanStack Router and client-side routing.
Netlify is configured from the repository root using `netlify.toml`; its build
base is `Website--main`.

## Build settings

The Netlify build command is `npm run build`, the publish directory is `dist`,
and functions are loaded from `netlify/functions`.

## Decap CMS

Decap CMS is served at `/admin/`. Its GitHub backend calls `/api/auth`, which
Netlify rewrites to the `auth` function. Add these environment variables in
the Netlify site dashboard:

- `GITHUB_CLIENT_ID`: the GitHub OAuth App client ID
- `GITHUB_CLIENT_SECRET`: the GitHub OAuth App client secret

Set the GitHub OAuth App's Authorization callback URL to
`https://rachnakardesignstudio.com/admin/`. The function uses the request
origin, so use the corresponding `/admin/` URL if deploying on a different
production domain.

## Security headers

`public/_headers` defines response headers (CSP, HSTS,
X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy).
The `/admin/*` path gets a relaxed CSP so the Decap CMS bundle (loaded from
unpkg.com) can run. Review the CSP if you add new third-party scripts, fonts,
or image hosts.

## SEO

`public/robots.txt` is included. Add `public/sitemap.xml` once you know your
production domain (sitemaps require absolute URLs).

## Verifying the build locally

```bash
cd Website--main
npm run build
npm run preview
```

The `/admin` and `/admin/*` redirects in `public/_redirects` remain ahead of
the SPA catch-all. There is no `/api/auth` rule in that file; the dedicated
Netlify rewrite is defined in `netlify.toml`.
