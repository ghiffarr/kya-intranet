# KYA · Laulima

Initial intranet review build with a working sign-in screen, Home dashboard, and first screens for Resources, How-To, Calendar, People, Talk Story, Start Here, and Project Protocols. All people, documents, and events are illustrative. Client source documents and account credentials are not included in the public repository.

## Local setup

Use Node.js 26.7.0 (`.nvmrc`).

```sh
npm ci
npm run accounts:setup
npm run dev
```

Open http://localhost:3000. The setup script creates two local review accounts, saves their passwords outside the repository in `../private/KYA-local-review-access.md`, and writes the server configuration to gitignored `.env.local`. It refuses to overwrite existing configuration. The development server binds only to the local machine.

```sh
npm run check   # lint, route types, TypeScript, and production build
npm test        # built production server: authentication and protected-route smoke checks
npm start      # production server after npm run build
```

## Review access and authentication

Auth.js Credentials handles sign-in and encrypted, HttpOnly session cookies with an eight-hour lifetime. Passwords are bcrypt hashes in server-only environment configuration. Pages check authentication on the server; signing out clears the browser session.

Configure these variables in Vercel Production and Preview:

- `AUTH_SECRET`: randomly generated signing/encryption secret.
- `AUTH_TRUST_HOST`: `true` for the trusted Vercel deployment host.
- `REVIEW_ACCOUNTS`: base64-encoded JSON array of `{id, name, email, passwordHash}` records. Store as a sensitive variable; do not add it to source control.

Passwords are provisioned separately and shared privately. Accounts are fixed review accounts with the same read-only access to sample content. There is no registration, password reset, email delivery, persistent staff database, or production identity lifecycle. Rotate review credentials by updating the environment and redeploying; rotate `AUTH_SECRET` to invalidate existing sessions.

This is a development review environment, not KYA’s employee identity system. Before real staff use, integrate KYA’s approved identity provider (Microsoft Entra ID if confirmed), document permissions, account administration, and durable abuse/rate-limit protection. Review access does not grant access to Microsoft or KYA systems.

## Current review interactions

- Sign in, retain a session across navigation/reload, and sign out.
- Search intranet areas, resources, guides, and sample people.
- Filter resources; open resource placeholder details.
- View fictional people profiles and office days.
- Open studio story and event details.
- Complete the sample Ajera checklist (in-page state only).
- Navigate the first screens on desktop and mobile.

Actual document downloads, calendar integration, content publishing, employee plans, and seminar request routing are not connected. Microsoft Forms and Power Automate still require KYA’s access and confirmed recipient/approval rules. The visual treatment remains a monochrome review direction for the design team.

## Git and Vercel

- Public source repository: https://github.com/ghiffarr/kya-intranet
- Review URL: https://kya-intranet.vercel.app
- Project dashboard: https://vercel.com/ghiffarrs-projects/kya-intranet
- Framework: Next.js App Router, React, TypeScript; Node.js 26.x.
- Install: `npm ci`; build: `npm run build`; application root: repository root.
- `main` automatically deploys to Vercel’s production target in the personal workspace. Feature branches use previews. This is a review deployment; KYA’s final production hosting remains subject to IT approval.
- Vercel Authentication is an additional deployment gate, separate from app login. Reviewer accounts alone do not pass that gate; share access through the Vercel project if needed.

Use feature branches and pull requests targeting `main`. GitHub Actions runs lint, types, build, and the authentication smoke checks. Never commit `.env.local`, passwords, service-account keys, or private client documents.
