# KYA intranet

Next.js App Router, React, and TypeScript development foundation. The black-and-white functional prototype and FigJam sitemap remain design references; this starter does not yet implement their features.

## Local development

Use Node.js 26.7.0 (recorded in `.nvmrc`) and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Development binds to the local machine only.

```sh
npm run check  # ESLint, route generation, TypeScript, production build
npm start      # serve the production build after npm run build
```

No environment variables or credentials are needed for the starter page.

## Git workflow

The repository is private under the personal GitHub account for now, as requested. Use feature branches and pull requests targeting `main`:

```sh
git switch -c feature/short-description
# make changes, then npm run check
git add <changed-files>
git commit -m "Describe the change"
git push -u origin HEAD
gh pr create --base main
```

GitHub Actions runs the same checks on PRs and pushes to `main`. Configure reviewer requirements when the project moves to Dorxata ownership.

## OpenCode and Vertex AI

OpenCode is installed on this machine. RJ provided the Vertex AI service-account credentials separately in ClickUp. Keep that JSON file outside this repository. In a terminal, use RJ's configuration with your actual credential path:

```sh
export GOOGLE_APPLICATION_CREDENTIALS="/absolute/path/outside/repository/dorxata-opencode.json"
export GOOGLE_CLOUD_PROJECT="lucident-alpha"
export VERTEX_LOCATION="global"
opencode
```

The Vertex connection was previously reported working in ClickUp; this setup does not re-test the external credentials. Never commit the JSON key or paste it into source files.

## Implementation decisions

- Development: Next.js, React, TypeScript.
- Seminar request pilot: Microsoft Forms and Power Automate after routing and approval rules are confirmed.
- Proposed production host: Vercel, pending KYA IT approval. No deployment is configured yet.
- Staff access: confirm identity provider and protection for pages, APIs, and direct document links with KYA IT. Microsoft Entra ID is the proposed option if KYA uses it. Authentication is not implemented in this starter; use sample content only.

## References

- [Environment setup](https://app.clickup.com/t/z8uq9mj48r)
- [Sitemap, user flows, and prototype](https://app.clickup.com/t/z8uq9mj48k)
- [Technical recommendations](https://app.clickup.com/t/z8uq9mj4nt)
