import assert from "node:assert/strict";

const base = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000";
const email = process.env.TEST_REVIEW_EMAIL;
const password = process.env.TEST_REVIEW_PASSWORD;
if (!email || !password)
  throw new Error("Set TEST_REVIEW_EMAIL and TEST_REVIEW_PASSWORD privately.");
const jar = new Map();
const protectionHeaders = process.env.VERCEL_AUTOMATION_BYPASS_SECRET
  ? {
      "x-vercel-protection-bypass": process.env.VERCEL_AUTOMATION_BYPASS_SECRET,
    }
  : {};
async function request(path, options = {}) {
  const response = await fetch(new URL(path, base), {
    ...options,
    redirect: "manual",
    headers: {
      ...protectionHeaders,
      Cookie: [...jar].map(([k, v]) => `${k}=${v}`).join("; "),
      ...options.headers,
    },
  });
  for (const cookie of response.headers.getSetCookie()) {
    const [entry] = cookie.split(";");
    const separator = entry.indexOf("=");
    jar.set(entry.slice(0, separator), entry.slice(separator + 1));
  }
  return response;
}
for (const path of ["/dashboard", "/resources", "/people", "/protocols"]) {
  const r = await request(path);
  assert.equal(r.status, 307, `Anonymous ${path} should redirect`);
  assert.equal(new URL(r.headers.get("location"), base).pathname, "/login");
}
assert.equal(await (await request("/api/auth/session")).json(), null);
async function signIn(pass) {
  const { csrfToken } = await (await request("/api/auth/csrf")).json();
  return request("/api/auth/callback/credentials", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "X-Auth-Return-Redirect": "1",
      Origin: base,
    },
    body: new URLSearchParams({
      csrfToken,
      email,
      password: pass,
      callbackUrl: `${base}/dashboard`,
    }),
  });
}
const invalid = await (await signIn("invalid-test-password")).json();
assert.match(invalid.url, /error=CredentialsSignin/);
assert.equal(await (await request("/api/auth/session")).json(), null);
const validResponse = await signIn(password);
const valid = await validResponse.json();
assert.ok(["/", "/dashboard"].includes(new URL(valid.url).pathname));
const session = await (await request("/api/auth/session")).json();
assert.equal(session.user.email, email);
const authCookies = validResponse.headers
  .getSetCookie()
  .filter((c) => /session-token/.test(c));
assert.ok(
  authCookies.some((c) => /HttpOnly/i.test(c)),
  "Session must be HttpOnly",
);
assert.ok(
  authCookies.every((c) => /SameSite=Lax/i.test(c)),
  "Session must be SameSite=Lax",
);
if (base.startsWith("https:"))
  assert.ok(
    authCookies.every((c) => /Secure/i.test(c)),
    "HTTPS sessions must use Secure cookies",
  );
const dashboard = await request("/dashboard");
assert.equal(dashboard.status, 200);
assert.match(await dashboard.text(), /Your everyday essentials/);
for (const path of [
  "/resources",
  "/how-to",
  "/calendar",
  "/people",
  "/talk-story",
  "/start-here",
  "/protocols",
]) {
  assert.equal(
    (await request(path)).status,
    200,
    `Signed-in ${path} should render`,
  );
}
const { csrfToken } = await (await request("/api/auth/csrf")).json();
await request("/api/auth/signout", {
  method: "POST",
  headers: {
    "Content-Type": "application/x-www-form-urlencoded",
    "X-Auth-Return-Redirect": "1",
    Origin: base,
  },
  body: new URLSearchParams({ csrfToken, callbackUrl: `${base}/login` }),
});
assert.equal(await (await request("/api/auth/session")).json(), null);
assert.equal((await request("/dashboard")).status, 307);
console.log(
  "PASS: anonymous protection, invalid login, valid login, secure session attributes, 8 protected screens, and logout.",
);
