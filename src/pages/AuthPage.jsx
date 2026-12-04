import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AccountRolePicker from "../components/AccountRolePicker";
import { ACCOUNT_ROLE_REQUIRED_MESSAGE, cleanAccountRole } from "../data/accountRoles";
import "./Auth.css";

// ---------------------------------------------------------------------------
// BRIDGE — DELETE THIS BLOCK once the Supabase project's redirect allow-list
// includes https://www.csec-compass.com/auth.
//
// Measured on the live site 2026-12-01: Supabase answers a signup for
// www.csec-compass.com with a link carrying redirect_to=https://csec-compass.vercel.app,
// because www is not yet in the allow-list. That old domain's /auth used to render a
// bare Sign In form and dead-end the student (the owner's "students can't buy").
// Until the setting changes, the old host forwards the callback to the canonical
// domain instead of swallowing it.
//
// It cannot loop: the guard is the EXACT hostname, so once the browser is on
// www.csec-compass.com (or anywhere else) the bridge does not fire again.
const LEGACY_VERCEL_HOST = "csec-compass.vercel.app";
const CANONICAL_ORIGIN = "https://www.csec-compass.com";

function forwardLegacyCallback() {
  if (typeof window === "undefined") return false;
  const { hostname, pathname, search, hash } = window.location;
  if (hostname !== LEGACY_VERCEL_HOST) return false;
  if (!/(^#|&)(access_token|error)=/.test(hash)) return false;
  window.location.replace(CANONICAL_ORIGIN + pathname + search + hash);
  return true;
}

// The hash Supabase puts on the callback URL is the ONLY place the outcome of a
// confirmation / recovery link is stated, and the old page never read it — which
// is why a confirmed student was shown a blank form with no idea what happened.
// Types are matched exactly; anything else falls through to the normal form.
function readCallbackKind(hash) {
  if (!hash || hash.length < 2) return null;
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  if (params.get("error") || params.get("error_code")) return "error";
  const type = params.get("type");
  if (type === "signup") return "signup";
  if (type === "recovery") return "recovery";
  return null;
}

export default function AuthPage({ mode: initialMode }) {
  const { signIn, signUp, resetPassword, user, loading } = useAuth();
  const [mode, setMode] = useState(initialMode || "signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  // Consent to the Terms and the Privacy Policy, taken BEFORE the account is
  // created (owner's legal review, 2026-09-22). Only the signup mode uses it.
  const [agreed, setAgreed] = useState(false);
  // The identity declaration (owner instruction 2026-11-05) — required on this
  // form exactly as it is on /signup. This is the SECOND account-creation form
  // on the site, so a step one form skipped would not be a required step at all
  // (the same reasoning as the consent box above).
  const [role, setRole] = useState("");
  // "signup" | "recovery" | "error" when this page load IS a link callback.
  const [callback, setCallback] = useState(null);
  // The bridge may already be sending this tab to the canonical domain.
  const [forwarding] = useState(() => forwardLegacyCallback());

  // Read the callback hash ONCE, on mount, before anything can clear it.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const kind = readCallbackKind(window.location.hash || "");
    if (!kind) return;
    setCallback(kind);
    if (kind === "error") {
      // Never the raw error_description: it is written for developers and the
      // student can do nothing with it. Say what happened and where to go.
      setError("This link has expired or has already been used. Use “Forgot password?” below to get a fresh one.");
      setMode("signin");
    } else if (kind === "recovery") {
      setMessage("Your password reset link has been accepted. Sign in below, or use “Forgot password?” for a fresh link.");
      setMode("signin");
    }
  }, []);

  // A confirmed student has a session, so do not leave them on a form: send them
  // to the subject list. The message shows first — the page has to say what just
  // happened, not silently teleport. A same-origin load (not a router push) keeps
  // this page free of a second router import for one redirect, and re-reads the
  // session the client has already stored.
  useEffect(() => {
    if (callback !== "signup" || loading) return;
    if (!user) {
      setMessage("Your email address is confirmed — sign in below to continue.");
      return;
    }
    setMessage("Your email address is confirmed. Taking you to the subjects…");
    const t = setTimeout(() => window.location.replace("/#subjects"), 1200);
    return () => clearTimeout(t);
  }, [callback, loading, user]);

  // Strip the hash only AFTER the auth client has consumed it: AuthContext sets
  // loading=false once getSession() has resolved, and that is the call that turns
  // #access_token=… into a session. Stripping earlier would sign the student out
  // and repeat the message on every refresh.
  useEffect(() => {
    if (loading || !callback) return;
    if (typeof window !== "undefined" && window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, [loading, callback]);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    // The button is disabled until the box is ticked, but Enter inside a field
    // can submit a form whose button is disabled in some browsers — so the rule
    // is enforced here too, where it cannot be skipped.
    if (mode === "signup" && !agreed) {
      setError("Please agree to the Terms of Service and the Privacy Policy to create an account.");
      return;
    }
    if (mode === "signup" && !cleanAccountRole(role)) {
      setError(ACCOUNT_ROLE_REQUIRED_MESSAGE);
      return;
    }
    setBusy(true);

    try {
      if (mode === "signin") {
        const { error } = await signIn(email, password);
        if (error) setError(error.message);
        else setMessage("Signed in successfully!");
      } else if (mode === "signup") {
        const { error } = await signUp(email, password, role);
        if (error) setError(error.message);
        else setMessage("Check your email for confirmation link!");
      } else if (mode === "reset") {
        const { error } = await resetPassword(email);
        if (error) setError(error.message);
        else setMessage("Check your email for reset link!");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const title = mode === "signin" ? "Sign In" : mode === "signup" ? "Create Account" : "Reset Password";
  const altText = mode === "signin" ? "Need an account?" : mode === "signup" ? "Already have an account?" : "";

  if (forwarding) return null;

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">{title}</h2>
        {message && <div className="auth-message success">{message}</div>}
        {error && <div className="auth-message error">{error}</div>}
        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <AccountRolePicker value={role} onChange={setRole} name="auth-signup-account-role" disabled={busy} />
          )}
          <div className="auth-field">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
          </div>
          {mode !== "reset" && (
            <div className="auth-field">
              <label>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} placeholder="At least 6 characters" />
            </div>
          )}
          {mode === "signup" && (
            <div className="auth-consent">
              <label className="auth-consent-label">
                <input
                  type="checkbox"
                  className="auth-consent-box"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <span>
                  I agree to the{" "}
                  <Link to="/terms" className="auth-consent-link">Terms of Service</Link> and the{" "}
                  <Link to="/privacy" className="auth-consent-link">Privacy Policy</Link>.
                </span>
              </label>
            </div>
          )}
          <button className="auth-btn" disabled={busy || (mode === "signup" && (!agreed || !cleanAccountRole(role)))}>
            {busy ? "Please wait..." : title}
          </button>
        </form>
        <div className="auth-links">
          {altText && (
            <button className="auth-link" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(""); setMessage(""); setAgreed(false); setRole(""); }}>
              {altText} {mode === "signin" ? "Sign up" : "Sign in"}
            </button>
          )}
          {mode === "signin" && (
            <button className="auth-link" onClick={() => { setMode("reset"); setError(""); setMessage(""); setAgreed(false); setRole(""); }}>
              Forgot password?
            </button>
          )}
          {mode === "reset" && (
            <button className="auth-link" onClick={() => { setMode("signin"); setError(""); setMessage(""); setAgreed(false); setRole(""); }}>
              Back to sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
