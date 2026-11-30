import type { AccountUsageProviderRow } from "@whilo/ui/features/account/account-usage-view";
import { useText } from "@whilo/ui/text";
import { createSignal, Show } from "solid-js";
import { type HostProviderSettings, HostProviderSettingsPanel } from "../settings/ProviderSettingsSection";
import type { HostDefaultProviderSource } from "../settings/provider-host-default";
import type { ProviderModelVisibilitySource } from "../settings/provider-model-visibility";
import type { ProviderPromptCacheSource } from "../settings/provider-prompt-cache";
import { WebHostPage } from "./WebHostPage";

export interface WebProvidersPageProps {
  /** The Providers settings of the connected host. Undefined while the host does not serve them. */
  settings: () => HostProviderSettings | undefined;
  hostName: string;
  /** The usage readings of each provider account, for the low-usage badge of an account. */
  usage?: readonly AccountUsageProviderRow[] | undefined;
  promptCache?: (() => ProviderPromptCacheSource | undefined) | undefined;
  modelVisibility?: (() => ProviderModelVisibilitySource | undefined) | undefined;
  hostDefaultProvider?: (() => HostDefaultProviderSource | undefined) | undefined;
  onBack: () => void;
}

/**
 * The Providers page of the web workspace: the same section the server settings show, as a page of
 * its own. Every call it makes is the host's own route; with no providers capability the section
 * stays empty rather than inventing state.
 */
export function WebProvidersPage(props: WebProvidersPageProps) {
  const { t } = useText();
  const [mount, setMount] = createSignal<HTMLElement>();
  return (
    <WebHostPage title={t("app.rail.providers")} hostName={props.hostName} onBack={props.onBack}>
      <div ref={setMount} class="web-providers-mount">
        <Show when={props.settings()}>
          {(settings) => (
            <HostProviderSettingsPanel
              {...settings()}
              usage={props.usage}
              hostName={props.hostName}
              selectMount={mount()}
              promptCache={props.promptCache?.()}
              modelVisibility={props.modelVisibility?.()}
              hostDefaultProvider={props.hostDefaultProvider?.()}
            />
          )}
        </Show>
      </div>
    </WebHostPage>
  );
}
