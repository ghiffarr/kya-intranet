import { randomBytes } from "node:crypto";
import { hash } from "bcryptjs";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
if (existsSync(".env.local"))
  throw new Error(
    ".env.local exists. Back it up and remove it before generating a new setup.",
  );
const accounts = [];
const access = [];
for (const [id, name, email] of [
  ["reviewer", "Reviewer", "reviewer@review.kya.example"],
  ["staff", "Staff Reviewer", "staff@review.kya.example"],
]) {
  const password = randomBytes(18).toString("base64url");
  accounts.push({ id, name, email, passwordHash: await hash(password, 12) });
  access.push({ name, email, password });
}
const env = {
  AUTH_SECRET: randomBytes(32).toString("base64url"),
  AUTH_TRUST_HOST: "true",
  REVIEW_ACCOUNTS: Buffer.from(JSON.stringify(accounts)).toString("base64"),
};
writeFileSync(
  ".env.local",
  Object.entries(env)
    .map(([k, v]) => `${k}='${v.replaceAll("$", "\\$")}'`)
    .join("\n") + "\n",
  { mode: 0o600 },
);
mkdirSync("../private", { recursive: true, mode: 0o700 });
writeFileSync(
  "../private/KYA-local-review-access.md",
  access
    .map((a) => `${a.name}\nEmail: ${a.email}\nPassword: ${a.password}\n`)
    .join("\n"),
  { mode: 0o600 },
);
console.log(
  "Local environment created. Credentials are saved outside the repository in ../private/KYA-local-review-access.md.",
);
