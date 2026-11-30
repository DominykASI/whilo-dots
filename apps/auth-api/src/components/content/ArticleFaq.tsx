import { For } from "solid-js";
import type { LandingQuestion } from "../../lib/landing-faq";
import { LandingIcon } from "../landing/LandingIcon";

/**
 * The questions at the foot of a prose article, drawn the way the comparison
 * pages draw theirs. The same list feeds the page's FAQPage JSON-LD, so the
 * questions a search engine reads are the ones the reader sees.
 */
export function ArticleFaq(props: { questions: readonly LandingQuestion[] }) {
  return (
    <section aria-label="Frequently asked questions">
      <h2>Frequently asked questions</h2>
      <div class="compare-faq-list">
        <For each={props.questions}>
          {(entry) => (
            <details class="compare-faq-item">
              <summary class="compare-faq-question">
                {entry.question}
                <LandingIcon name="chevron-down" class="compare-faq-chevron" />
              </summary>
              <p class="compare-faq-answer">{entry.answer}</p>
            </details>
          )}
        </For>
      </div>
    </section>
  );
}
