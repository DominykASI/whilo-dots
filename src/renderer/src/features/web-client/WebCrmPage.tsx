import type { MessagingOverview, WhatsAppOverview } from "@whilo/contracts/ipc";
import type { AppTextKey } from "@whilo/i18n";
import { useText } from "@whilo/ui/text";
import { createEffect, createSignal, For, Show } from "solid-js";
import type { HostMessagingApi } from "../connectors/host-messaging-port";
import type { HostWhatsAppApi } from "../connectors/whatsapp-connector";
import { WebHostPage } from "./WebHostPage";

type CrmPlatform = "slack" | "discord" | "telegram" | "whatsapp";

interface CrmChannel {
  platform: CrmPlatform;
  workspaceId: string;
  name: string;
  state: string;
  enabled: boolean;
}

interface CrmContact {
  platform: CrmPlatform;
  workspaceId: string;
  id: string;
  name: string;
  kind: "contact" | "group";
}

const PLATFORM_TITLE: Record<CrmPlatform, AppTextKey> = {
  slack: "connector.slack.title",
  discord: "connector.discord.title",
  telegram: "connector.telegram.title",
  whatsapp: "connector.whatsapp.title",
};

const PLATFORM_CONNECTED: Record<CrmPlatform, AppTextKey> = {
  slack: "connector.slack.statusConnected",
  discord: "connector.discord.statusConnected",
  telegram: "connector.telegram.statusConnected",
  whatsapp: "connector.whatsapp.statusConnected",
};

const PLATFORM_ATTENTION: Record<CrmPlatform, AppTextKey> = {
  slack: "connector.slack.statusAttention",
  discord: "connector.discord.statusAttention",
  telegram: "connector.telegram.statusAttention",
  whatsapp: "connector.whatsapp.statusAttention",
};

/**
 * The CRM page of the web workspace: the channels the host's messaging connectors reach, and the
 * contacts that can give them work — today that is the allowed senders of each linked WhatsApp
 * number. Slack, Discord and Telegram expose their connections but no member list through
 * `connectors-v1`, so their rows show the workspace only. There is no pipeline or deal store; this
 * page reads what the host already reports and nothing else.
 */
export function WebCrmPage(props: {
  serverId: string;
  hostName: string;
  /** The `connectors-v1` messaging API of the host. Absent when the host does not serve it. */
  messaging?: HostMessagingApi | undefined;
  /** The `whatsapp-connector-v1` API of the host. Absent when the host does not serve it. */
  whatsApp?: HostWhatsAppApi | undefined;
  onBack: () => void;
}) {
  const { t } = useText();
  const [state, setState] = createSignal<{
    loading: boolean;
    channels: CrmChannel[];
    contacts: CrmContact[];
    /** A section whose read failed says so instead of looking empty. */
    failed: Partial<Record<"messaging" | "whatsapp", boolean>>;
  }>({ loading: true, channels: [], contacts: [], failed: {} });

  function connectionState(channel: CrmChannel): string {
    if (channel.state === "connected" && channel.enabled) return t(PLATFORM_CONNECTED[channel.platform]);
    if (channel.state === "paused" || !channel.enabled) return t("webClient.crm.paused");
    return t(PLATFORM_ATTENTION[channel.platform]);
  }

  async function load() {
    setState((current) => ({ ...current, loading: true }));
    const channels: CrmChannel[] = [];
    const contacts: CrmContact[] = [];
    const failed: { messaging?: boolean; whatsapp?: boolean } = {};

    const messaging = props.messaging;
    if (messaging) {
      const reads = await Promise.all(
        (["slack", "discord", "telegram"] as const).map(async (platform): Promise<CrmChannel[]> => {
          try {
            const overview: MessagingOverview = await messaging.hostOverview({ platform }, props.serverId);
            return overview.connections.map((connection) => ({
              platform,
              workspaceId: connection.workspaceId,
              name: connection.workspaceName,
              state: connection.state,
              enabled: connection.enabled,
            }));
          } catch {
            failed.messaging = true;
            return [];
          }
        }),
      );
      channels.push(...reads.flat());
    }

    const whatsApp = props.whatsApp;
    if (whatsApp) {
      try {
        const overview: WhatsAppOverview = await whatsApp.hostGetWhatsAppOverview(props.serverId);
        for (const connection of overview.connections) {
          channels.push({
            platform: "whatsapp",
            workspaceId: connection.workspaceId,
            name: connection.workspaceName,
            state: connection.state,
            enabled: connection.enabled,
          });
        }
        for (const account of overview.accounts) {
          for (const sender of account.allowedSenders) {
            contacts.push({
              platform: "whatsapp",
              workspaceId: account.workspaceId,
              id: sender.id,
              name: sender.name,
              kind: sender.kind,
            });
          }
        }
      } catch {
        failed.whatsapp = true;
      }
    }

    setState({ loading: false, channels, contacts, failed });
  }

  createEffect(
    () => ({ serverId: props.serverId, messaging: props.messaging, whatsApp: props.whatsApp }),
    () => void load(),
  );

  return (
    <WebHostPage title={t("app.rail.crm")} hostName={props.hostName} onBack={props.onBack}>
      <section class="web-crm-section" aria-label={t("webClient.crm.channels")}>
        <h3 class="web-crm-heading">{t("webClient.crm.channels")}</h3>
        <Show when={state().failed.messaging || state().failed.whatsapp}>
          <p class="web-crm-note">{t("webClient.crm.readFailed")}</p>
        </Show>
        <Show
          when={state().channels.length > 0}
          fallback={
            <Show when={!state().loading && !state().failed.messaging && !state().failed.whatsapp}>
              <p class="web-crm-note">{t("webClient.crm.channelsEmpty")}</p>
            </Show>
          }
        >
          <ul class="web-crm-list">
            <For each={state().channels}>
              {(channel) => (
                <li class="web-crm-row">
                  <span class="web-crm-platform">{t(PLATFORM_TITLE[channel.platform])}</span>
                  <span class="web-crm-name" title={channel.name}>
                    {channel.name}
                  </span>
                  <span class="web-crm-state">{connectionState(channel)}</span>
                </li>
              )}
            </For>
          </ul>
        </Show>
      </section>
      <section class="web-crm-section" aria-label={t("webClient.crm.contacts")}>
        <h3 class="web-crm-heading">{t("webClient.crm.contacts")}</h3>
        <Show
          when={state().contacts.length > 0}
          fallback={
            <Show when={!state().loading && !state().failed.whatsapp}>
              <p class="web-crm-note">{t("webClient.crm.contactsEmpty")}</p>
            </Show>
          }
        >
          <ul class="web-crm-list">
            <For each={state().contacts}>
              {(contact) => (
                <li class="web-crm-row">
                  <span class="web-crm-platform">{t(PLATFORM_TITLE[contact.platform])}</span>
                  <span class="web-crm-name" title={contact.name}>
                    {contact.name}
                  </span>
                  <span class="web-crm-state">
                    {t(contact.kind === "group" ? "webClient.crm.kind.group" : "webClient.crm.kind.contact")}
                  </span>
                </li>
              )}
            </For>
          </ul>
        </Show>
      </section>
    </WebHostPage>
  );
}
