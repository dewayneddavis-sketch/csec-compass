// Verification harness: the email-confirmation callback (owner-reported
// "students can't buy", 2026-12-01).
//   node tools/check-auth-callback.mjs                  # checks + red controls
//   node tools/check-auth-callback.mjs --no-red-control # checks only
//
// WHAT WENT WRONG, measured on the live site: a new student signed up on
// www.csec-compass.com, the Supabase confirmation email carried
// redirect_to=https://csec-compass.vercel.app/auth (the OLD domain), and that
// page rendered a bare Sign In form — no "your email is confirmed", no session on
// the domain the student was buying from. Two independent causes:
//   1. AuthContext built the redirect from a hardcoded vercel.app default, so the
//      link named the wrong domain whenever the env var was unset;
//   2. AuthPage never read the #…type=signup / #…error=… hash Supabase appends to
//      the callback, so the outcome of the click was thrown away.
// This harness pins the fix to those two facts, plus the temporary bridge that
// forwards the old domain's callbacks until Supabase's redirect allow-list
// includes www.csec-compass.com.
//
// It is a SOURCE scan, deliberately: the bug is a wrong string and a missing
// branch, and both are visible in the file. The red controls below prove each
// assertion bites by reverting the exact line it is pinned to — never "origin/main",
// which stops meaning "the buggy version" the moment this branch merges.

import { readFileSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");

const RED_CONTROL = !process.argv.includes("--no-red-control");

let pass = 0;
let fail = 0;
const section = (t) => console.log(`\n== ${t}`);

// Copy is written for humans, so comments are not code: strip whole-line and
// trailing `//` comments before looking for a hardcoded domain, or the comment
// that EXPLAINS the bug would be reported as the bug.
const stripComments = (src) =>
  src
    .split("\n")
    .filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l))
    .map((l) => l.replace(/\s\/\/[^"'`]*$/, ""))
    .join("\n");

// ---------------------------------------------------------------------------
// The checker. Inputs are parameters so every red control can doctor them.
// ---------------------------------------------------------------------------
function authProblems(input) {
  const problems = [];
  const add = (p) => problems.push(p);
  const ctx = stripComments(input.authContext);
  const page = stripComments(input.authPage);
  const ctxRaw = input.authContext;

  // ---- A1/A2: both emails are built from the origin the student is on -------
  if (!/emailRedirectTo:\s*authRedirectUrl\("\/auth"\)/.test(ctx)) {
    add('A1: AuthContext signUp does not build emailRedirectTo from authRedirectUrl("/auth") — the confirmation link can name a domain other than the one the student is on');
  }
  if (!/redirectTo:\s*authRedirectUrl\("\/auth\/reset-password"\)/.test(ctx)) {
    add('A2: AuthContext resetPassword does not build redirectTo from authRedirectUrl("/auth/reset-password") — a reset link would send the student to another domain');
  }

  // ---- A3: the helper reads window.location.origin -------------------------
  const helperBody = ctx.match(/export function authRedirectOrigin\(\)\s*\{[\s\S]*?\n\}/);
  if (!helperBody) add("A3: AuthContext has no authRedirectOrigin() helper — there is nowhere the current origin is read");
  else if (!/window\.location\.origin/.test(helperBody[0])) {
    add("A3: authRedirectOrigin() does not read window.location.origin, so the redirect is not the origin the student is on");
  }

  // ---- A4: no hardcoded production domain as a value -----------------------
  if (/"https:\/\/csec-compass\.vercel\.app"/.test(ctx)) {
    add('A4: AuthContext still carries "https://csec-compass.vercel.app" as a code value — that hardcoded default IS the bug');
  }

  // ---- A5/A6/A7: the three callback branches ------------------------------
  if (!/if \(type === "signup"\) return "signup";/.test(page)) {
    add("A5: AuthPage has no type=signup branch — a confirmed student is shown a blank form");
  }
  if (!/if \(type === "recovery"\) return "recovery";/.test(page)) {
    add("A6: AuthPage has no type=recovery branch — a reset link says nothing");
  }
  if (!/params\.get\("error"\) \|\| params\.get\("error_code"\)/.test(page)) {
    add("A7a: AuthPage has no error branch — an expired or already-used link looks like a bare form");
  }
  // The message for a dead link must be OUR sentence, never the raw
  // error_description (written for developers, actionable by nobody).
  const errBranch = page.match(/if \(kind === "error"\) \{[\s\S]*?\n    \}/);
  if (!errBranch) add("A7b: AuthPage has no `kind === \"error\"` branch to message the student");
  else if (!/setError\(\s*"/.test(errBranch[0])) {
    add("A7b: the error branch does not set a written sentence — it must not pass the raw error_description through");
  }
  if (/error_description\s*[,)]/.test(page) || /set(Error|Message)\([^)]*error_description/.test(page)) {
    add("A7b: AuthPage surfaces the raw error_description to the student");
  }
  if (!/Forgot password\?/.test(page)) {
    add("A7c: the page no longer offers \"Forgot password?\", which is where a dead link sends the student");
  }

  // ---- A8: the hash is stripped after it is read --------------------------
  if (!/window\.history\.replaceState\(/.test(page)) {
    add("A8: AuthPage never strips the callback hash, so a refresh repeats the message (and re-runs the token exchange)");
  } else if (!/if \(loading \|\| !callback\) return;[\s\S]{0,400}replaceState\(/.test(page)) {
    add("A8: the hash is not stripped after loading settles — stripping before getSession() consumes it would sign the student out");
  }

  // ---- A9: the bridge is guarded on the EXACT legacy hostname -------------
  if (!/const LEGACY_VERCEL_HOST = "csec-compass\.vercel\.app";/.test(page)) {
    add('A9: AuthPage does not name the legacy host exactly ("csec-compass.vercel.app")');
  }
  if (!/hostname !== LEGACY_VERCEL_HOST\) return false;/.test(page)) {
    add("A9: the bridge is not guarded by an exact hostname comparison — a loose guard could fire on www and loop");
  }
  if (/hostname\.(endsWith|startsWith|includes)\(/.test(page)) {
    add("A9: the bridge guard is a substring/prefix test on hostname, which is what makes a forward loop possible");
  }

  // ---- A10: it forwards path + hash to the canonical origin ---------------
  if (!/const CANONICAL_ORIGIN = "https:\/\/www\.csec-compass\.com";/.test(page)) {
    add("A10: the bridge does not name the canonical origin https://www.csec-compass.com");
  }
  if (!/window\.location\.replace\(CANONICAL_ORIGIN \+ pathname \+ search \+ hash\)/.test(page)) {
    add("A10: the bridge does not forward to CANONICAL_ORIGIN keeping pathname + search + hash");
  }

  // ---- A11: it only fires on a real callback ------------------------------
  if (!/\(access_token\|error\)=\/\.test\(hash\)/.test(page)) {
    add("A11: the bridge fires on any hash — it must only forward a hash carrying access_token or error");
  }

  // ---- A12: while forwarding it renders nothing ---------------------------
  if (!/if \(forwarding\) return null;/.test(page)) {
    add("A12: AuthPage renders the form while the bridge is forwarding — the student would see a form flash on the wrong domain");
  }

  // ---- A13: no OTHER source file re-introduces the old domain -------------
  if (input.otherSrc !== null) {
    const hits = input.otherSrc.filter((f) => /"https:\/\/csec-compass\.vercel\.app"/.test(stripComments(f.src)));
    for (const h of hits) add(`A13: ${h.path} hardcodes "https://csec-compass.vercel.app"`);
  }

  // ---- A14: the helper is exported, so AuthPage and tests share one rule --
  if (!/export function authRedirectOrigin\(/.test(ctx) || !/export function authRedirectUrl\(/.test(ctx)) {
    add("A14: the redirect helpers are not exported — every caller would re-derive the origin and drift");
  }
  // ...and the doc comment still says why it is not a default domain.
  if (!/VITE_APP_URL is a FALLBACK/.test(ctxRaw)) {
    add("A14: the comment explaining why VITE_APP_URL is only a fallback is gone");
  }

  return problems;
}

// Every .js/.jsx under src/, for A13.
function walk(dir) {
  const out = [];
  for (const name of readdirSync(join(root, dir))) {
    const rel = `${dir}/${name}`;
    if (statSync(join(root, rel)).isDirectory()) out.push(...walk(rel));
    else if (/\.jsx?$/.test(name)) out.push(rel);
  }
  return out;
}

const AUTH_CONTEXT = "src/context/AuthContext.jsx";
const AUTH_PAGE = "src/pages/AuthPage.jsx";
const otherSrc = walk("src")
  .filter((p) => p !== AUTH_CONTEXT && p !== AUTH_PAGE)
  .map((p) => ({ path: p, src: read(p) }));

const REAL = {
  authContext: read(AUTH_CONTEXT),
  authPage: read(AUTH_PAGE),
  otherSrc,
};
const cloneReal = () => ({ authContext: REAL.authContext, authPage: REAL.authPage, otherSrc: REAL.otherSrc });

section("1. the confirmation callback on the real tree");
{
  const problems = authProblems(REAL);
  if (problems.length === 0) pass += 1;
  else { fail += problems.length; for (const p of problems) console.log(`FAIL: ${p}`); }
  console.log(`    scanned ${otherSrc.length + 2} source file(s) (${AUTH_CONTEXT}, ${AUTH_PAGE}, ${otherSrc.length} other)`);
  const again = authProblems(REAL);
  if (again.length === 0) pass += 1;
  else { fail += 1; console.log("FAIL: the caller is not green on the real tree, so the red runs below prove nothing"); }
}

// ---------------------------------------------------------------------------
// Red controls. Each reverts the exact pinned line, must produce a failure
// matching a named regex, and then the caller must be green again.
// ---------------------------------------------------------------------------
if (RED_CONTROL) {
  section("2. red controls — every assertion is proved to bite");
  const red = (name, why, expect, mutate) => {
    const input = cloneReal();
    const applied = mutate(input);
    if (applied === false) {
      fail += 1;
      console.log(`BROKEN ${name} — the pinned edit did not apply, so this control proves nothing`);
      return false;
    }
    const problems = authProblems(input);
    const missed = expect.filter((re) => !problems.some((p) => re.test(p)));
    const caught = missed.length === 0;
    console.log(`${caught ? "ok  " : "MISS"} ${name} — ${why}`);
    if (!caught) {
      console.log(`     expected ${expect.map(String).join(" | ")}`);
      console.log(`     got ${problems.slice(0, 3).join(" | ") || "(nothing)"}`);
    }
    return caught;
  };
  // Replace exactly once, and report BROKEN when the pinned text is gone.
  const pin = (obj, key, from, to) => {
    if (!obj[key].includes(from)) return false;
    obj[key] = obj[key].replace(from, to);
    return true;
  };

  const results = [
    red("RC1", 'signUp reverts to the hardcoded vercel.app default -> A1 + A4',
      [/^A1: AuthContext signUp/, /^A4: AuthContext still carries/],
      (i) => pin(i, "authContext", 'emailRedirectTo: authRedirectUrl("/auth"),',
        'emailRedirectTo: "https://csec-compass.vercel.app" + "/auth",')),
    red("RC2", "resetPassword reverts to a hardcoded domain -> A2",
      [/^A2: AuthContext resetPassword/],
      (i) => pin(i, "authContext", 'redirectTo: authRedirectUrl("/auth/reset-password"),',
        'redirectTo: "https://csec-compass.vercel.app" + "/auth/reset-password",')),
    red("RC3", "the helper stops reading window.location.origin -> A3",
      [/^A3: authRedirectOrigin\(\) does not read window\.location\.origin/],
      (i) => pin(i, "authContext",
        'typeof window.location.origin === "string"\n      ? window.location.origin\n      : "";',
        '"";')),
    red("RC4", "the type=signup branch is deleted -> A5",
      [/^A5: AuthPage has no type=signup branch/],
      (i) => pin(i, "authPage", '  if (type === "signup") return "signup";\n', "")),
    red("RC5", "the type=recovery branch is deleted -> A6",
      [/^A6: AuthPage has no type=recovery branch/],
      (i) => pin(i, "authPage", '  if (type === "recovery") return "recovery";\n', "")),
    red("RC6", "the error branch is deleted -> A7a",
      [/^A7a: AuthPage has no error branch/],
      (i) => pin(i, "authPage", '  if (params.get("error") || params.get("error_code")) return "error";\n', "")),
    red("RC7", "the dead-link message becomes the raw error_description -> A7b",
      [/^A7b: the error branch does not set a written sentence/],
      (i) => pin(i, "authPage",
        'setError("This link has expired or has already been used. Use “Forgot password?” below to get a fresh one.");',
        'setError(params.get("error_description"));')),
    red("RC8", "the hash is no longer stripped -> A8",
      [/^A8: AuthPage never strips the callback hash/],
      (i) => pin(i, "authPage",
        '      window.history.replaceState(null, "", window.location.pathname + window.location.search);\n', "")),
    red("RC9", "the bridge guard is loosened to a suffix test -> A9",
      [/^A9: the bridge is not guarded by an exact hostname comparison/, /^A9: the bridge guard is a substring/],
      (i) => pin(i, "authPage", "if (hostname !== LEGACY_VERCEL_HOST) return false;",
        'if (!hostname.endsWith("vercel.app")) return false;')),
    red("RC10", "the bridge forwards somewhere other than the canonical origin -> A10",
      [/^A10: the bridge does not forward to CANONICAL_ORIGIN/],
      (i) => pin(i, "authPage", "window.location.replace(CANONICAL_ORIGIN + pathname + search + hash);",
        'window.location.replace("/auth" + hash);')),
    red("RC11", "the bridge fires on any hash -> A11",
      [/^A11: the bridge fires on any hash/],
      (i) => pin(i, "authPage", "if (!/(^#|&)(access_token|error)=/.test(hash)) return false;",
        "if (!hash) return false;")),
    red("RC12", "the forwarding branch stops rendering null -> A12",
      [/^A12: AuthPage renders the form while the bridge is forwarding/],
      (i) => pin(i, "authPage", "  if (forwarding) return null;\n", "")),
    red("RC13", "another source file hardcodes the old domain -> A13",
      [/^A13: src\/pages\/SignupPage\.jsx hardcodes/],
      (i) => {
        i.otherSrc = i.otherSrc.map((f) =>
          f.path === "src/pages/SignupPage.jsx"
            ? { ...f, src: `${f.src}\nconst LEGACY = "https://csec-compass.vercel.app";\n` }
            : f);
        return i.otherSrc.some((f) => f.path === "src/pages/SignupPage.jsx");
      }),
  ];

  const caughtAll = results.every(Boolean);
  if (caughtAll) pass += 1; else { fail += 1; console.log("FAIL: a red control did not bite"); }
  const green = authProblems(REAL).length === 0;
  if (green) pass += 1; else { fail += 1; console.log("FAIL: the caller is no longer green on the untouched real tree after the red controls"); }
  const bit = results.filter(Boolean).length;
  console.log(`    ${bit}/${results.length} red controls bit; caller green again: ${green}`);
  console.log(`\ncheck-auth-callback: ${fail === 0 ? "green" : "RED"} — A1-A14 over 2 callback files + ${otherSrc.length} other source file(s), ${pass} passed / ${fail} failed, ${bit}/${results.length} red controls bit`);
} else {
  console.log(`\ncheck-auth-callback: ${fail === 0 ? "green" : "RED"} — A1-A14 over 2 callback files + ${otherSrc.length} other source file(s), ${pass} passed / ${fail} failed (red controls SKIPPED)`);
}

process.exit(fail === 0 ? 0 : 1);
