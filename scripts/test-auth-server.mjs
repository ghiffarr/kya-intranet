import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { hash } from "bcryptjs";
import { setTimeout } from "node:timers/promises";
const password = randomBytes(18).toString("base64url");
const email = "ci@review.kya.example";
const base = "http://127.0.0.1:3187";
const env = {
  ...process.env,
  AUTH_URL: base,
  AUTH_SECRET: randomBytes(32).toString("base64url"),
  AUTH_TRUST_HOST: "true",
  REVIEW_ACCOUNTS: Buffer.from(
    JSON.stringify([
      {
        id: "ci",
        name: "CI Reviewer",
        email,
        passwordHash: await hash(password, 12),
      },
    ]),
  ).toString("base64"),
};
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    "3187",
  ],
  { env, stdio: ["ignore", "pipe", "pipe"] },
);
let logs = "";
server.stdout.on("data", (d) => {
  logs += d;
});
server.stderr.on("data", (d) => {
  logs += d;
});
try {
  let ready = false;
  for (let i = 0; i < 60; i++) {
    if (server.exitCode !== null) throw new Error("Test server exited early.");
    try {
      const r = await fetch(`${base}/login`);
      if (r.status === 200) {
        ready = true;
        break;
      }
    } catch {}
    await setTimeout(500);
  }
  if (!ready) throw new Error("Test server did not start.");
  const test = spawn(process.execPath, ["scripts/smoke-auth.mjs"], {
    env: {
      ...env,
      TEST_BASE_URL: base,
      TEST_REVIEW_EMAIL: email,
      TEST_REVIEW_PASSWORD: password,
    },
    stdio: "inherit",
  });
  const code = await new Promise((resolve) => test.once("exit", resolve));
  if (code !== 0) throw new Error("Authentication smoke checks failed.");
} catch (error) {
  console.error(error.message);
  console.error(logs);
  process.exitCode = 1;
} finally {
  server.kill("SIGTERM");
}
