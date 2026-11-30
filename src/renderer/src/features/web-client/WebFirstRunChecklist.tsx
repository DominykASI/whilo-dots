import type { AppTextKey } from "@whilo/i18n";
import { Button, Check, IconButton, X } from "@whilo/ui";
import { useText } from "@whilo/ui/text";
import { createMemo, createSignal, For, Show } from "solid-js";
import {
  readWebFirstRun,
  WEB_FIRST_RUN_STEP_IDS,
  type WebFirstRunState,
  type WebFirstRunStepId,
  webFirstRunStepDone,
  webFirstRunStepDoneOrManual,
  writeWebFirstRun,
} from "./web-first-run";

const STEP_KEYS = {
  start: { title: "webClient.firstRun.check.start", hint: "webClient.firstRun.check.start.hint" },
  agent: { title: "webClient.firstRun.check.agent", hint: "webClient.firstRun.check.agent.hint" },
  beyond: { title: "webClient.firstRun.check.beyond", hint: "webClient.firstRun.check.beyond.hint" },
} as const satisfies Record<WebFirstRunStepId, { title: AppTextKey; hint: AppTextKey }>;

/**
 * The post-welcome checklist, the dots counterpart of the Pets `OnboardingChecklist`: it appears
 * once the welcome is answered and stays until every step is done or it is dismissed. Steps the
 * browser can detect check themselves; "Go further" is marked by hand.
 */
export function WebFirstRunChecklist() {
  const { t } = useText();
  const [state, setState] = createSignal<WebFirstRunState>(readWebFirstRun());

  const status = createMemo(() =>
    WEB_FIRST_RUN_STEP_IDS.map((id) => ({
      id,
      auto: webFirstRunStepDone(state(), id),
      done: webFirstRunStepDoneOrManual(state(), id),
    })),
  );
  const doneCount = () => status().filter((step) => step.done).length;
  const allDone = () => doneCount() === WEB_FIRST_RUN_STEP_IDS.length;

  const visible = () => state().welcomeDoneAt !== undefined && state().checklistDismissed !== true;

  function toggle(id: WebFirstRunStepId): void {
    const current = state();
    const manual = current.manual ?? [];
    const next = manual.includes(id) ? manual.filter((entry) => entry !== id) : [...manual, id];
    writeWebFirstRun({ manual: next });
    setState({ ...current, manual: next });
  }

  function dismiss(): void {
    writeWebFirstRun({ checklistDismissed: true });
    setState((current) => ({ ...current, checklistDismissed: true }));
  }

  return (
    <Show when={visible()}>
      <aside class="web-first-run-checklist" aria-label={t("webClient.firstRun.check.title")}>
        <div class="web-first-run-checklist-head">
          <h2>{t("webClient.firstRun.check.title")}</h2>
          <IconButton label={t("common.close")} class="web-first-run-checklist-close" onClick={dismiss}>
            <X size={14} aria-hidden="true" />
          </IconButton>
        </div>
        <div
          class="web-first-run-checklist-progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={WEB_FIRST_RUN_STEP_IDS.length}
          aria-valuenow={doneCount()}
          aria-label={t("webClient.firstRun.check.title")}
        >
          <div
            class="web-first-run-checklist-progress-fill"
            style={{ width: `${(doneCount() / WEB_FIRST_RUN_STEP_IDS.length) * 100}%` }}
          />
        </div>
        <ul>
          <For each={status()}>
            {(step) => {
              const keys = STEP_KEYS[step.id];
              const row = (
                <>
                  <span class="web-first-run-checklist-mark" data-done={step.done ? "" : undefined} aria-hidden="true">
                    <Check size={10} strokeWidth={3} />
                  </span>
                  <span class="web-first-run-checklist-text">
                    <span class="web-first-run-checklist-title" data-done={step.done ? "" : undefined}>
                      {t(keys.title)}
                    </span>
                    <Show when={!step.done}>
                      <span class="web-first-run-checklist-hint">{t(keys.hint)}</span>
                    </Show>
                  </span>
                  <Show when={!step.done && !step.auto}>
                    <span class="web-first-run-checklist-markdone">{t("webClient.firstRun.check.markDone")}</span>
                  </Show>
                </>
              );
              return (
                <li>
                  {step.auto ? (
                    <div class="web-first-run-checklist-row">{row}</div>
                  ) : (
                    <Button
                      type="button"
                      variant="ghost"
                      class="web-first-run-checklist-row"
                      aria-pressed={step.done ? "true" : "false"}
                      onClick={() => toggle(step.id)}
                    >
                      {row}
                    </Button>
                  )}
                </li>
              );
            }}
          </For>
        </ul>
        <Show when={allDone()}>
          <p class="web-first-run-checklist-done">{t("webClient.firstRun.check.done")}</p>
        </Show>
      </aside>
    </Show>
  );
}
