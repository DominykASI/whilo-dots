import { Link } from "@tanstack/solid-router";
import { ArticleFaq } from "../../components/content/ArticleFaq";
import { AI_EMPLOYEES_VS_AUTOMATION_FAQ } from "./faqs";

export function AiEmployeesVsAutomationTools() {
  return (
    <>
      <p>
        Automation tools and AI employees get sold as the same thing. They are not. One moves data between apps when you
        tell it to. The other holds a job: it has routines, memory, and a computer, and it decides what to do when you
        are not looking. Choosing between them is a budget decision, but it is also a decision about who owns the
        judgment calls.
      </p>
      <p>
        This guide compares the two honestly — including the cases where a $20/month workflow tool is the right answer
        and an AI employee is overkill.
      </p>

      <h2>The one-sentence difference</h2>
      <p>
        <strong>
          Automation tools execute the steps you define. AI employees own an outcome and figure out the steps
          themselves.
        </strong>
      </p>
      <p>
        That difference sounds small until you try to automate something fuzzy — like "keep our social presence alive
        and respond to people who talk about us." There is no fixed sequence of steps for that. There is a goal, a brand
        voice, and a lot of judgment.
      </p>

      <h2>What automation tools actually are</h2>
      <p>
        Zapier, Make, and n8n are workflow engines. You connect triggers to actions: when a form is submitted, create a
        row and send a Slack message. Each step is deterministic. If the condition doesn't match, nothing happens —
        which is a feature, not a bug, when you need reliability.
      </p>
      <p>
        n8n is the most agent-adjacent of the three. Its AI Agent node lets you put an LLM inside a workflow, and its
        self-hosted Community edition is free under a Sustainable Use License. n8n Cloud starts at €20/month for 2,500
        executions; each chatbot message counts as an execution, which matters if you plan conversational bots. Make and
        Zapier pricing changes often — verify current plans before you budget.
      </p>
      <p>
        <strong>What they do well:</strong>
      </p>
      <ul>
        <li>Deterministic, auditable pipelines. Every run is logged step by step.</li>
        <li>Huge connector catalogs — n8n alone lists 500+ integrations.</li>
        <li>Cheap at low volume. A Zap that fires 100 times a month costs almost nothing.</li>
        <li>You stay in control of every action because you wrote every action.</li>
      </ul>
      <p>
        <strong>What they do not do:</strong>
      </p>
      <ul>
        <li>
          No memory of your brand. The workflow doesn't know your voice, your past campaigns, or why last month's post
          flopped.
        </li>
        <li>
          No initiative. If nobody triggers the workflow, nothing happens — including at 2am on a Sunday when a customer
          complains on Twitter.
        </li>
        <li>
          You build it. Every edge case is your problem. n8n's visual canvas is powerful and has a real learning curve.
        </li>
      </ul>

      <h2>What AI employees actually are</h2>
      <p>
        An AI employee is a persistent agent with a role. It has memory that survives restarts, a routine (it wakes up
        on a schedule), tools (a browser, connected apps, sometimes its own computer), and a scope of authority —
        usually with human approval gates on anything public-facing.
      </p>
      <p>The category split into four forms in 2026:</p>
      <ol>
        <li>
          <strong>General AI employees</strong> — one assistant for inbox, calendar, and admin (Lindy at
          $29.99/seat/month is the best-known example).
        </li>
        <li>
          <strong>One-job AI workers</strong> — a single deep function like outbound sales (11x from $36,000/year,
          Artisan reported at $1,500–$3,750/month).
        </li>
        <li>
          <strong>Agentic workspaces</strong> — platforms where you assemble a team of agents yourself (Relevance AI
          from $19/month, Gumloop from $37/month, n8n with its AI nodes).
        </li>
        <li>
          <strong>Marketing employees</strong> — agents pre-built for a business function, not a generic assistant.
          Whilo's Pets sit here: ready-made marketing agents that create content, publish to social networks, reply to
          customers, and run tests, from $10/month in credits or $39/month for the Pro+ plan.
        </li>
      </ol>

      <h2>Where automation wins — honestly</h2>
      <p>Automation is the better choice when:</p>
      <ul>
        <li>
          <strong>The task has a fixed shape.</strong> Invoice → accounting row → confirmation email. There is one
          correct path; judgment adds risk.
        </li>
        <li>
          <strong>You need provable reliability.</strong> Compliance-adjacent flows, payment webhooks, data syncs.
          Deterministic steps are easier to audit than agent decisions.
        </li>
        <li>
          <strong>Volume is high and uniform.</strong> 10,000 form submissions a month through one pipeline is cheaper
          as executions than as agent runs.
        </li>
        <li>
          <strong>You already have the steps written down.</strong> If you can describe the process as a checklist,
          automation executes it faithfully.
        </li>
      </ul>
      <p>
        n8n self-hosted is also the right answer if your constraint is "my data never leaves my infrastructure" and you
        have someone who can run a server.
      </p>

      <h2>Where AI employees win</h2>
      <p>Employees win when the work is fuzzy, continuous, and judgment-heavy:</p>
      <ul>
        <li>
          <strong>The task is a goal, not a recipe.</strong> "Grow our LinkedIn presence" has no workflow diagram. An
          agent can decide what to post, when, and how to respond to comments — then report back.
        </li>
        <li>
          <strong>The work happens on a schedule you don't control.</strong> Customers don't comment during business
          hours. Agents with routines work the night shift.
        </li>
        <li>
          <strong>Context matters across days.</strong> A workflow forgets everything between runs. An employee
          accumulates brand memory: what performed, what flopped, how the founder writes.
        </li>
        <li>
          <strong>You want the loop closed.</strong> Automation can publish a post. An employee publishes it, watches
          the replies, responds in the brand voice, and feeds the results into the next piece.
        </li>
      </ul>
      <p>
        The pricing math also shifts. Lindy charges $29.99 per seat per month for a generalist assistant. Whilo's
        marketing employees start at $10/month in credits, with the Pro+ plan at $39/month including 10,000 credits and
        3 always-on computers. Against a $2,000/month agency retainer or a part-time marketer, the comparison is not
        close — but against a $20/month Zapier plan for one narrow pipeline, automation still wins on price.
      </p>

      <h2>The practical answer for most small businesses</h2>
      <p>Most teams end up with both, and that is correct:</p>
      <ul>
        <li>
          <strong>Automation for plumbing.</strong> Data syncs, notifications, webhooks, form routing. n8n self-hosted
          or a low-tier cloud plan handles this for near-zero cost.
        </li>
        <li>
          <strong>Employees for judgment work.</strong> Content, community replies, campaign testing, inbox triage that
          requires reading intent.
        </li>
      </ul>
      <p>
        The mistake is using automation for fuzzy work (you end up building a fragile decision tree that breaks on the
        first novel comment) or using agents for plumbing (you pay agent prices for work a webhook does better and
        cheaper).
      </p>
      <p>
        If your bottleneck is marketing output specifically — posts, replies, tests, reports — that is the narrow case
        where a pre-built marketing employee beats both generic automation and a generic AI assistant. Whilo's Pets are
        built for exactly that loop; the <Link to="/pricing">pricing page</Link> shows what $10/month in credits
        actually buys.
      </p>
      <p>
        For teams that want to assemble their own agent workforce with hosted computers,{" "}
        <Link to="/app">Whilo Dots</Link> covers the workspace side — see the <Link to="/app-preview">app preview</Link>
        .
      </p>

      <ArticleFaq questions={AI_EMPLOYEES_VS_AUTOMATION_FAQ} />
    </>
  );
}
