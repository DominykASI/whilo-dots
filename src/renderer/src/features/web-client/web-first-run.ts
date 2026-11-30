import { FIRST_AGENT_SUGGESTIONS, type FirstAgentSuggestion } from "@whilo/ui/features/agents/FirstAgentSetup";
import { z } from "zod";

/**
 * The dots first-run record, kept in this browser's localStorage like the desktop onboarding's
 * `whilo-onboarding-*` keys: the welcome was answered, the first agent exists, and how far the
 * checklist got. One record per browser, not per account — the same trade the Pets onboarding makes.
 */
export interface WebFirstRunState {
  /** Epoch ms when the welcome was answered, by a pick or by skipping. */
  welcomeDoneAt?: number | undefined;
  /** Epoch ms when the first agent was created through the first-agent form. */
  agentCreatedAt?: number | undefined;
  /** The checklist card was dismissed. */
  checklistDismissed?: boolean | undefined;
  /** Checklist steps the user marked done by hand. */
  manual?: string[] | undefined;
}

const STORAGE_KEY = "whilo.web.first-run";
/** The quick-start pick waits here between the welcome dialog and the first-agent form. */
const PENDING_START_KEY = "whilo.web.first-run.pending-start";

export const WEB_FIRST_RUN_STEP_IDS = ["start", "agent", "beyond"] as const;
export type WebFirstRunStepId = (typeof WEB_FIRST_RUN_STEP_IDS)[number];

function storage(): Storage | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

const storedStateSchema = z.object({
  welcomeDoneAt: z.number().optional(),
  agentCreatedAt: z.number().optional(),
  checklistDismissed: z.boolean().optional(),
  manual: z.array(z.string()).optional(),
});

export function readWebFirstRun(): WebFirstRunState {
  try {
    const raw = storage()?.getItem(STORAGE_KEY);
    const parsed = storedStateSchema.safeParse(JSON.parse(raw ?? "{}"));
    return parsed.success ? parsed.data : {};
  } catch {
    return {};
  }
}

export function writeWebFirstRun(patch: Partial<WebFirstRunState>): void {
  try {
    storage()?.setItem(STORAGE_KEY, JSON.stringify({ ...readWebFirstRun(), ...patch }));
  } catch {}
}

/** A checklist step is done when the record says so or the user marked it by hand. */
export function webFirstRunStepDone(state: WebFirstRunState, id: WebFirstRunStepId): boolean {
  switch (id) {
    case "start":
      return state.welcomeDoneAt !== undefined;
    case "agent":
      return state.agentCreatedAt !== undefined;
    case "beyond":
      // Channels, routines and team invites have no browser-side signal; the user marks this one.
      return false;
  }
}

export function webFirstRunStepDoneOrManual(state: WebFirstRunState, id: WebFirstRunStepId): boolean {
  return webFirstRunStepDone(state, id) || (state.manual ?? []).includes(id);
}

/** Records the welcome's answer and, when the user picked a starter, the suggestion to prefill. */
export function finishWebFirstRunWelcome(suggestionId: string | null): void {
  writeWebFirstRun({ welcomeDoneAt: Date.now() });
  try {
    const store = storage();
    if (suggestionId) store?.setItem(PENDING_START_KEY, suggestionId);
    else store?.removeItem(PENDING_START_KEY);
  } catch {}
}

/** The suggestion the welcome picked, consumed once by the first-agent form. */
export function takeWebFirstRunStart(): FirstAgentSuggestion | null {
  try {
    const store = storage();
    const id = store?.getItem(PENDING_START_KEY);
    store?.removeItem(PENDING_START_KEY);
    if (!id) return null;
    return FIRST_AGENT_SUGGESTIONS.find((suggestion) => suggestion.id === id) ?? null;
  } catch {
    return null;
  }
}

export function markWebFirstRunAgentCreated(): void {
  writeWebFirstRun({ agentCreatedAt: Date.now() });
}
