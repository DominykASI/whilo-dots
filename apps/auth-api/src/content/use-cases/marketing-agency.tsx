import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { AGENCY_FAQ } from "./faqs";

export function MarketingAgency() {
  return (
    <>
      <p>
        Agency growth is linear cost: every new client means another junior hire, another community-management queue,
        another reporting spreadsheet. Whilo flips the math — one Team plan gives every client a dedicated AI marketing
        employee with its own brand memory, on flat pricing with no per-seat charge. You keep the strategy and the
        client relationships; the Pet runs the execution.
      </p>

      <h2>A Tuesday with your Pet</h2>
      <p>
        7am — the Pet drafts the week's posts for each client account, already in each brand's voice. 9am — overnight
        comment threads get drafted replies; the account manager approves the batch between standup and coffee. 2pm —
        the weekly report compiles itself from the action log and lands in the client's inbox before the account manager
        even opens the dashboard. Nothing shipped without an approval; nothing reported without a record.
      </p>

      <h2>What the Pet does — the job description</h2>
      <p>
        <strong>Hours:</strong> 24/7. <strong>Reports to:</strong> the account manager. <strong>Job:</strong> create
        on-brand content per client, publish to the connected networks (~27 providers), draft replies to comments and
        messages, run tests, and compile the weekly report from its own action log. Each Pet keeps one client's voice,
        data and past campaigns as memory — clients never share a brain.
      </p>

      <h2>The setup</h2>
      <ol>
        <li>Put the agency on a Team plan — Pro at $149/mo covers 10 seats and 50,000 credits.</li>
        <li>Create one Pet per client; load that client's brand memory once.</li>
        <li>Connect each client's social accounts to their Pet.</li>
        <li>Set approval policy: public actions wait for the account manager; internal drafts can auto-run.</li>
      </ol>

      <p>
        For the agency's own workflows — report generation across clients, lead triage, internal ops —{" "}
        <Link to="/app">Whilo Dots</Link> adds persistent agents with shared channels and routines.
      </p>

      <h2>What stays human</h2>
      <p>
        Strategy, client relationships, creative direction, launch decisions and every final public approval. The Pet is
        the execution layer — the part of the roster that burns out juniors and inflates retainers. It does not replace
        the account manager; it makes one account manager carry twice the roster.
      </p>

      <h2>Pricing fit</h2>
      <p>
        Team Pro at $149/mo flat covers a small roster — compare that to one junior hire at $1,500+/mo fully loaded, who
        still only works business hours. Team Ultra at $499/mo scales the roster further. The action log doubles as an
        auditable deliverable trail — the thing clients actually pay retainers for.
      </p>

      <p>
        See the staffing math in{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-lindy" }}>
          Whilo vs Lindy
        </Link>{" "}
        and{" "}
        <Link to="/compare/$slug" params={{ slug: "whilo-vs-hiring-a-virtual-assistant" }}>
          Whilo vs hiring a VA
        </Link>
        , plus{" "}
        <Link to="/alternatives/$slug" params={{ slug: "best-ai-employees" }}>
          the AI employee roundup
        </Link>
        .
      </p>

      <ArticleFaq questions={AGENCY_FAQ} />

      <h2>Whilo is not for you if…</h2>
      <p>
        …your clients buy strategy and senior judgment above all else, or your deliverables are genuinely bespoke
        creative work a template-trained Pet cannot touch. Whilo is the execution layer — agencies that sell thinking
        still need senior humans for the thinking. For the roster math, it is the cheapest leverage you can add this
        quarter.
      </p>
      <p>
        Scale the roster without scaling headcount — <Link to="/app">start your Team plan</Link>.
      </p>
    </>
  );
}
