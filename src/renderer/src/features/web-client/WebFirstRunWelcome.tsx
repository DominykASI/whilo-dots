import { Button, Dialog } from "@whilo/ui";
import { AgentAvatar } from "@whilo/ui/features/agents/AgentAvatar";
import { FIRST_AGENT_SUGGESTIONS } from "@whilo/ui/features/agents/FirstAgentSetup";
import { useText } from "@whilo/ui/text";
import { createSignal, For, Show } from "solid-js";
import { finishWebFirstRunWelcome, readWebFirstRun } from "./web-first-run";

/**
 * The dots welcome: one dialog after sign-in that asks what the agents will do first. A pick is
 * the optional segment step — it prefills the first-agent form the workspace opens on its own —
 * and skipping lands on the same form empty. Shown once per browser, like the Pets welcome.
 */
export function WebFirstRunWelcome() {
  const { t } = useText();
  const [open, setOpen] = createSignal(readWebFirstRun().welcomeDoneAt === undefined);

  function finish(suggestionId: string | null): void {
    finishWebFirstRunWelcome(suggestionId);
    setOpen(false);
  }

  return (
    <Show when={open()}>
      <Dialog.Root
        open
        onOpenChange={(next) => {
          if (!next) finish(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay class="web-first-run-backdrop">
            <Dialog.Content class="web-first-run-dialog">
              <header class="web-first-run-header">
                <Dialog.Title>{t("webClient.firstRun.title")}</Dialog.Title>
                <Dialog.Description>{t("webClient.firstRun.subtitle")}</Dialog.Description>
              </header>
              <p class="web-first-run-prompt">{t("webClient.firstRun.prompt")}</p>
              <div class="web-first-run-grid">
                <For each={FIRST_AGENT_SUGGESTIONS}>
                  {(suggestion) => (
                    <Button
                      type="button"
                      variant="ghost"
                      class="web-first-run-card"
                      onClick={() => finish(suggestion.id)}
                    >
                      <AgentAvatar
                        seed={suggestion.avatarSeed}
                        hue={suggestion.avatarHue}
                        motion="idle"
                        animationOffset={suggestion.animationOffset}
                      />
                      <span class="web-first-run-card-name">{t(suggestion.nameKey)}</span>
                      <span class="web-first-run-card-description">{t(suggestion.descriptionKey)}</span>
                    </Button>
                  )}
                </For>
              </div>
              <footer class="web-first-run-footer">
                <Button type="button" variant="ghost" size="sm" onClick={() => finish(null)}>
                  {t("webClient.firstRun.skip")}
                </Button>
              </footer>
            </Dialog.Content>
          </Dialog.Overlay>
        </Dialog.Portal>
      </Dialog.Root>
    </Show>
  );
}
