import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { CLINIC_FAQ } from "./faqs";

export function ClinicAesthetics() {
  return (
    <>
      <p>
        Clinic owners are clinicians first — marketing happens sporadically, between patients, and health-adjacent
        claims need review before anything publishes. That is exactly where generic AI tools are dangerous and where
        Whilo's approval gates become the feature, not the limitation: a Pet that drafts everything and ships nothing
        without a human yes.
      </p>

      <h2>A Tuesday with your Pet</h2>
      <p>
        Morning — the Pet drafts this week's "myth vs fact" post about a treatment you actually offer, and it waits in
        the approval queue because every public post does. Midday — it drafts replies to the Google and Instagram
        reviews that came in overnight, flagging the one negative review for the practice manager to handle personally.
        Afternoon — it compiles the lapsed-patient segment for the front desk to call, with the draft reactivation
        message attached.
      </p>

      <h2>What the Pet does</h2>
      <ul>
        <li>
          Educational content: "what to expect" explainers, myth-vs-fact posts, treatment education — high-intent,
          low-risk.
        </li>
        <li>Review responses drafted for the networks you connect, always behind approval.</li>
        <li>Reactivation drafts for lapsed patients — flagged for staff, never sent to patients directly.</li>
        <li>Internal reports: what ran, what got engagement, what needs a human decision.</li>
      </ul>

      <h2>Compliance, honestly</h2>
      <p>
        Whilo is not a HIPAA-covered service and does not give medical or legal advice — say it plainly, because clinics
        deserve the truth. What it offers is marketing execution with human approval: you load your practice's services,
        tone and compliance constraints as brand rules, and every public post and patient-facing reply waits for your
        review. The Pet drafts; the practice decides. For regulated marketing, that division is the whole product.
      </p>

      <h2>The setup</h2>
      <ol>
        <li>Create a Pet for the practice; load services, tone and compliance constraints as brand memory.</li>
        <li>Connect the practice's public social and review channels.</li>
        <li>Set routines for educational content, review replies and reactivation drafts.</li>
        <li>Require approval on every public action — it is the default anyway.</li>
      </ol>

      <h2>What stays human</h2>
      <p>
        Clinical judgment, patient communication, anything clinical — and every public word, because approval is
        mandatory for posts and replies. The front desk keeps the phone; the Pet keeps the content calendar from dying.
      </p>

      <h2>Pricing fit</h2>
      <p>
        Pro+ at $39/mo covers a single practice's marketing loop. The approval gate is the selling point, not a
        limitation — lead with it when you evaluate.
      </p>

      <p>
        See the enterprise side in{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-artisan" }}>
          Whilo vs Artisan
        </Link>{" "}
        — Whilo is not enterprise-only — and the{" "}
        <Link to="/use-cases/$slug" params={{ slug: "marketing-agency" }}>
          agency use case
        </Link>
        .
      </p>

      <ArticleFaq questions={CLINIC_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …you want an AI that publishes clinical claims autonomously, or you need a HIPAA-covered vendor — Whilo is
        neither, and any tool claiming otherwise is lying to you. What it is: a drafting engine with a mandatory human
        gate, which for a clinic is precisely the safe way to use AI in marketing.
      </p>
      <p>
        Marketing that respects the regulation — <Link to="/app">start at $39/mo</Link>.
      </p>
    </>
  );
}
