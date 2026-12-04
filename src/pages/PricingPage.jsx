import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import {
  FALLBACK_SUBJECT_OPTIONS,
  SCHOOL_LICENSES,
  buildSubjectOptions,
  bundleSavingsDetail,
  bundleSavingsLabel,
  resolvePreselectedSubject,
} from "../data/pricingSubjects";
import {
  BUYER_ROLE_IDS,
  BUYER_ROLE_LABELS,
  BUYER_ROLE_QUESTION,
  BUYER_ROLE_HINT,
  BUYER_ROLE_REQUIRED_MESSAGE,
  cleanBuyerRole,
} from "../data/buyerRoles";
import "./Pricing.css";

// The per-subject plan and the bundle. Every subject on the platform is
// purchasable on its own at the same $9.99 (owner decision 2026-09-18) — the
// dropdown below the "Per Subject" card lists all of them, and it is populated
// from content/subjects.json (see src/data/pricingSubjects.js) so it cannot fall
// behind the catalog again. The bundle's saving is computed from the number of
// subjects rather than written down, so the copy stays true as subjects ship.
// What still has to be answered before "Buy Now" can reach Stripe, said in the
// buyer's own words. "" means nothing is missing. The button stays clickable and
// this line carries the explanation, because a disabled button that says nothing
// is indistinguishable from a purchase that is blocked (owner, 2026-11-30).
function buyMissing(planId, subjectId, buyerRole) {
  if (planId === "subject" && !subjectId) {
    return "Choose the subject you want above, then press Buy Now.";
  }
  if ((planId === "subject" || planId === "bundle") && !cleanBuyerRole(buyerRole)) {
    return BUYER_ROLE_REQUIRED_MESSAGE;
  }
  return "";
}

function plansFor(subjectCount) {
  return [
    {
      id: "subject",
      name: "Per Subject",
      price: "$9.99",
      description: "Full access to one subject",
      features: ["All lessons and modules", "Interactive experiments", "Knowledge check quizzes", "Progress tracking"],
    },
    {
      id: "bundle",
      name: "All Subjects Bundle",
      price: "$49.99",
      description: "Full access to every subject on the platform",
      features: [
        "Everything in Per Subject",
        "Every subject we publish — CSEC and City & Guilds",
        `Bundle pricing — ${bundleSavingsLabel(subjectCount)}`,
        // the same saving in dollars, so the comparison can be checked by hand
        bundleSavingsDetail(subjectCount),
      ].filter(Boolean),
      popular: true,
    },
  ];
}

// School License ladder: imported from src/data/pricingSubjects.js, which owns
// the display amounts and is also what src/data/guideFacts.js (the Compass Guide)
// quotes — one array, so the page and the guide cannot quote different prices.
// priceType is the tier id and must stay in sync with
// api/checkout/create-session.js (SCHOOL_LICENSES), which owns the Stripe price
// ids. Seats × per-student rate: 50×$25, 100×$20, 150×$15.

// A school licence is bought by the school, which names itself and the person
// who will run its console (owner direction 2026-09-20). Both travel with the
// checkout so the school is set up the moment the payment lands — nobody has to
// create it by hand. The server re-validates both (this is only a courtesy
// check so the buyer is not bounced to Stripe with a field missing).
const EMAIL_RE = /^[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
const MAX_SCHOOL_NAME = 120;

export default function PricingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  // Every paywall link in the app is /pricing?subject=<id>.
  const [searchParams] = useSearchParams();
  const requestedSubject = searchParams.get("subject") || "";
  const [busy, setBusy] = useState(null);
  const [message, setMessage] = useState("");
  // null = the buyer has not chosen yet, so the link's subject (if any) applies.
  const [chosenSubject, setChosenSubject] = useState(null);
  // Start from the full static list so the dropdown is never empty or partial,
  // then replace it with the catalog (the same 23 subjects) when it arrives.
  const [subjectOptions, setSubjectOptions] = useState(FALLBACK_SUBJECT_OPTIONS);
  // Who the licence belongs to and who runs its console — asked once, above the
  // three tiers, because every tier needs the same two answers.
  const [schoolName, setSchoolName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  // Optional: the child this subject/bundle purchase is for. Sent to the
  // checkout, and the webhook turns it into a parent↔child link after payment.
  const [childEmail, setChildEmail] = useState("");
  // Who the buyer says they are (owner addition 2026-09-26): asked under the
  // subject selector and on the bundle, before the money moves. It travels in
  // the checkout metadata and the webhook records it on the grant, so a teacher
  // who buys on their own can link students afterwards. "" = not answered yet.
  const [buyerRole, setBuyerRole] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch("/content/subjects.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((catalog) => {
        if (!cancelled && catalog) setSubjectOptions(buildSubjectOptions(catalog));
      })
      .catch(() => {
        // Keep the static list — a failed fetch must never shrink the dropdown.
      });
    return () => { cancelled = true; };
  }, []);

  // The paywall link's subject preselects the dropdown — derived rather than
  // written into state, so it is right on the first paint and an explicit choice
  // by the buyer always wins over the link.
  const requestedSubjectId = resolvePreselectedSubject(requestedSubject, subjectOptions);
  const subjectId = chosenSubject === null ? requestedSubjectId : chosenSubject;

  // A link naming a subject we do not know is a stale link, not a forgotten
  // choice: say so plainly instead of "Please select a subject first".
  const unmatchedSubjectLink = Boolean(requestedSubject) && !subjectId;
  const plans = plansFor(subjectOptions.length);

  async function handleBuy(planId, selectedSubjectId) {
    if (!user) { navigate("/login"); return; }
    if (planId === "subject" && !selectedSubjectId) {
      setMessage("Please select a subject first.");
      return;
    }
    // A school licence needs the school and its admin before we send the buyer
    // to Stripe — that is what lets the school set itself up with no one in the
    // middle. The server refuses a school tier without them, so this check keeps
    // the buyer from losing their place to a round trip.
    let school = null;
    if (SCHOOL_LICENSES.some((tier) => tier.priceType === planId)) {
      const name = schoolName.trim().replace(/\s+/g, " ");
      const admin = adminEmail.trim().toLowerCase();
      if (!name) {
        setMessage("Enter your school's name above — the licence is registered to that school.");
        return;
      }
      if (name.length > MAX_SCHOOL_NAME) {
        setMessage(`School name is too long (max ${MAX_SCHOOL_NAME} characters).`);
        return;
      }
      if (!EMAIL_RE.test(admin)) {
        setMessage(
          "Enter the email of the person who will run your school's account (for example principal@school.edu.jm)."
        );
        return;
      }
      school = { name, adminEmail: admin };
    }
    // The child's email rides with a subject or bundle purchase only (a school
    // licence is not a family purchase). A typo here is the parent's only chance
    // to make the link, so it is caught before the buyer is sent to Stripe.
    let child = "";
    if (planId === "subject" || planId === "bundle") {
      child = childEmail.trim().toLowerCase();
      if (child && !EMAIL_RE.test(child)) {
        setMessage(
          "That child's email doesn't look right — check it, or clear the field to buy without linking a child."
        );
        return;
      }
    }
    setBusy(planId);
    setMessage("");
    // The self-identified role (subject/bundle only). Answered here rather than
    // guessed: a teacher who is recorded as a student can link nobody, and the
    // server refuses to invent a role, so this is the buyer's only chance to say.
    const role = planId === "subject" || planId === "bundle" ? cleanBuyerRole(buyerRole) : "";
    if ((planId === "subject" || planId === "bundle") && !role) {
      setBusy(null);
      setMessage(BUYER_ROLE_REQUIRED_MESSAGE);
      return;
    }
    try {
      const res = await fetch("/api/checkout/create-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceType: planId,
          subjectId: planId === "subject" ? selectedSubjectId : null,
          userId: user.id,
          successUrl: window.location.origin + "/account",
          cancelUrl: window.location.origin + "/pricing",
          schoolName: school ? school.name : null,
          adminEmail: school ? school.adminEmail : null,
          childEmail: child || null,
          buyerRole: role || null,
        }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else setMessage("Error creating checkout: " + (data.error || "Unknown"));
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="pricing-page">
      <div className="pricing-header">
        <h1>Choose Your Plan</h1>
        <p>Unlock full access to exam prep materials.</p>
      </div>
        {/* Optional, and only for the two plans above: a parent who buys a
            single subject or the bundle can name their child so the purchase
            also links that child to their parent dashboard. The webhook writes
            the link after payment (api/stripe/webhook.js) — this field is the
            only place a child link is ever made, which is why leaving it blank
            simply buys without one. */}
        <div className="pricing-child">
          <label className="pricing-field">
            <span>Your child&rsquo;s email (optional) — track their progress</span>
            <input
              className="pricing-input"
              type="email"
              value={childEmail}
              placeholder="aaliyah@school.edu"
              onChange={(e) => setChildEmail(e.target.value)}
            />
          </label>
          <p className="pricing-child-hint">
            Add your child&rsquo;s email and this purchase also links them to your Parent dashboard,
            where you can follow their lessons, labs and quiz scores. Access stays with your account
            — they practise on their own free account.
          </p>
        </div>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <div key={plan.id} className={`pricing-card ${plan.popular ? "popular" : ""}`}>
            {plan.popular && <span className="pricing-badge">Best Value</span>}
            <h2 className="pricing-name">{plan.name}</h2>
            <p className="pricing-price">{plan.price}</p>
            <p className="pricing-desc">{plan.description}</p>
            <ul className="pricing-features">
              {plan.features.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
            {plan.id === "subject" && (
              <label className="pricing-subject-label">
                Which subject?
                <select
                  className="pricing-select"
                  value={subjectId || ""}
                  onChange={(e) => setChosenSubject(e.target.value)}
                >
                  <option value="" disabled>Select a subject…</option>
                  {subjectOptions.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </label>
            )}
            {plan.id === "subject" && unmatchedSubjectLink && (
              <p className="pricing-subject-note">
                That link didn&rsquo;t match a subject on the platform — choose the subject you
                want above. Any of the {subjectOptions.length} subjects can be bought on its own.
              </p>
            )}
            {/* Who the buyer is (owner addition 2026-09-26). Asked on the two
                plans a person buys for themselves or a class — under the
                subject selector on the single-subject card, and on the bundle
                before purchase. A school licence deliberately does NOT ask:
                there the school is the buyer and its admin arranges its own
                teachers and students. */}
            {(plan.id === "subject" || plan.id === "bundle") && (
              <div className="pricing-role">
                <label className="pricing-subject-label" htmlFor={`buyer-role-${plan.id}`}>
                  {BUYER_ROLE_QUESTION}
                </label>
                <select
                  id={`buyer-role-${plan.id}`}
                  className="pricing-select pricing-role-select"
                  value={buyerRole}
                  onChange={(e) => setBuyerRole(e.target.value)}
                >
                  <option value="" disabled>{BUYER_ROLE_QUESTION}</option>
                  {BUYER_ROLE_IDS.map((id) => (
                    <option key={id} value={id}>{BUYER_ROLE_LABELS[id]}</option>
                  ))}
                </select>
                <p className="pricing-role-hint">{BUYER_ROLE_HINT}</p>
              </div>
            )}
            {/* Owner 2026-11-30: the button is NEVER dead. A greyed-out "Buy
                Now" that explains nothing is what made a brand-new account
                believe purchasing was blocked — the school cards next to it
                were live, so the two consumer cards looked broken. The gap is
                now said in place, and the click still refuses exactly as
                before (handleBuy keeps both guards). */}
            <button
              className="pricing-btn"
              onClick={() => handleBuy(plan.id, plan.id === "subject" ? subjectId : null)}
              disabled={busy === plan.id}
            >
              {busy === plan.id ? "Redirecting..." : "Buy Now"}
            </button>
            {buyMissing(plan.id, subjectId, buyerRole) && (
              <p className="pricing-buy-hint">{buyMissing(plan.id, subjectId, buyerRole)}</p>
            )}
          </div>
        ))}
      </div>

      <section className="pricing-school">
        <div className="pricing-school-header">
          <h2>School Licenses</h2>
          <p>
            One-year licence for a whole class or year group. Every seat gets its own student
            account with all subjects, lessons, interactive labs, practice questions, timed mock
            exams and end-of-course knowledge checks.
          </p>
        </div>

        {/* Asked once, for whichever tier is bought. These two answers are what
            set the school up: the payment creates the school and hands its
            console to this person, so nothing waits on us. */}
        <div className="pricing-school-form">
          <h3 className="pricing-school-form-title">Your school</h3>
          <p className="pricing-school-form-hint">
            Tell us whose licence this is and who will run it. The account is ready as soon as the
            payment goes through — classes, teachers and students are yours to arrange from there.
          </p>
          <div className="pricing-school-form-fields">
            <label className="pricing-field">
              <span>School name</span>
              <input
                className="pricing-input"
                type="text"
                value={schoolName}
                maxLength={MAX_SCHOOL_NAME}
                placeholder="e.g. Wolmer's Boys' School"
                onChange={(e) => setSchoolName(e.target.value)}
              />
            </label>
            <label className="pricing-field">
              <span>Who should run this school&rsquo;s account?</span>
              <input
                className="pricing-input"
                type="email"
                value={adminEmail}
                placeholder="principal@school.edu.jm"
                onChange={(e) => setAdminEmail(e.target.value)}
              />
            </label>
          </div>
          <p className="pricing-school-form-hint">
            That person signs in at <code>/school</code> with their own account to add teachers,
            students and classes — and sees only this school, never another.
          </p>
        </div>

        <div className="pricing-school-grid">
          {SCHOOL_LICENSES.map((tier) => (
            <div key={tier.priceType} className="pricing-card tier">
              <h3 className="pricing-name">Up to {tier.seats} students</h3>
              <p className="pricing-price">
                ${tier.price.toLocaleString("en-US")}
                <span className="pricing-per-year"> / year</span>
              </p>
              <p className="pricing-desc">${tier.perStudent} per student, per year</p>
              <ul className="pricing-features">
                <li>Every subject on the platform</li>
                <li>Up to {tier.seats} student accounts</li>
                <li>One year of access</li>
                <li>One payment — no recurring subscription</li>
              </ul>
              <button
                className="pricing-btn"
                onClick={() => handleBuy(tier.priceType, null)}
                disabled={busy === tier.priceType}
              >
                {busy === tier.priceType ? "Redirecting..." : "Buy License"}
              </button>
            </div>
          ))}
        </div>
        <p className="pricing-school-note">
          Larger cohort? Add a second licence to the same account, or contact us for a custom
          quote — the school pays per seat used.
        </p>
      </section>

      {message && <div className="pricing-message">{message}</div>}
      <p className="pricing-note">
        All purchases are one-time payments. No recurring subscriptions.
      </p>
      {/* The refund/access policy lives in the Terms. Said on the page where the
          money changes hands, so nobody has to go looking for it (owner legal
          review 2026-09-22). */}
      <p className="pricing-note pricing-legal-note">
        One year of access from purchase. Refunds per our{" "}
        <Link to="/terms" className="pricing-legal-link">Terms of Service</Link> — how we handle
        your data is in the{" "}
        <Link to="/privacy" className="pricing-legal-link">Privacy Policy</Link>.
      </p>
      {/* The owner's A5 one-pager is also the site's downloadable flyer (owner
          decision 2026-09-22): same stable URL as before — /leave-behind.pdf —
          but now the final two-sided A5 that opens without a password, where the
          file it replaces asked for one. Kept down here with the access/refund
          line rather than up in the header (lead's re-scope): a parent or a
          school weighing a licence can find it, and it does not shout over the
          plans. */}
      <p className="pricing-note pricing-flyer-note">
        Prefer something you can print and pass on?{" "}
        <a
          className="pricing-flyer-link"
          href="/leave-behind.pdf"
          download="csec-compass-flyer.pdf"
        >
          Download our flyer (PDF)
        </a>
      </p>
    </div>
  );
}
