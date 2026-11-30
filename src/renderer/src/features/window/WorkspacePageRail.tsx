import { isUpdateActivePhase } from "@whilo/contracts/ipc";
import { AGENT_TASKS_CAPABILITY } from "@whilo/contracts/team-protocol/agent-tasks-v1";
import type { SidebarView } from "@whilo/ui/features/sidebar/sidebar-types";
import { PageRail, type PageRailPage } from "@whilo/ui/features/window/PageRail";
import { useText } from "@whilo/ui/text";
import { appPort } from "../../app-port";
import { useLayout } from "../../layout";
import { ModeToggle } from "../../ModeToggle";
import { usePlatform } from "../../platform";
import { whiloMode } from "../../whilo-mode";
import { useChannels } from "../channels/channels-context";
import { useCustomAgents } from "../custom-agents/custom-agents-context";
import { useServerActions } from "../servers/server-actions";
import { serverSupportsCapability } from "../servers/server-capabilities";
import { useServers } from "../servers/servers-context";
import { useSettings } from "../settings/settings-context";
import { useUpdates } from "../updates/updates-context";
import { useWhatsNew } from "../updates/whats-new-context";
import { usePlanLimitRows } from "../usage/plan-limit-rows";
import { RailHelpMenu } from "./RailHelpMenu";
import { useWindowPage } from "./window-page-context";

/**
 * The page rail of the desktop window. Agents, Routines, Workflows, Schedule, Usage, Marketplace and
 * Settings change the page in the card.
 */
export function WorkspacePageRail(props: { hidden: boolean }) {
  const text = useText();
  const windowPage = useWindowPage();
  const { openAppSettings, setSkillsMarketplaceOpen } = useSettings();
  const updates = useUpdates();
  const layout = useLayout();
  const channels = useChannels();
  const whatsNew = useWhatsNew();
  const { activeServer } = useServers();
  const serverActions = useServerActions();
  const platform = usePlatform();
  /** macOS draws the window buttons in the top row of the rail. Windows and Linux show the logo there. */
  const logo = () => {
    const info = platform.appInfo();
    return info && info.platform !== "darwin" ? { variant: info.variant } : undefined;
  };
  /** Agents and Routines show the same page; they set the list of the sidebar. */
  function showSidebarView(view: SidebarView) {
    windowPage.showAgents();
    // An open channel would stay in the middle with no row in the list.
    if (view === "routines") channels.close();
    layout.setSidebarView(view);
  }
  const usageRows = usePlanLimitRows();
  const { customAgentUsage } = useCustomAgents();
  /** The custom agents run on this computer, so a joined server does not show their usage. */
  const localAgentUsage = () => (activeServer()?.kind === "local" ? customAgentUsage() : []);
  /** The compact sidebar has no footer, so the update island does not show. The Settings button then marks the update. */
  const updateNotice = () => {
    const phase = updates.status().phase;
    if (!layout.leftPanelCompact() || !isUpdateActivePhase(phase)) return undefined;
    return text.t(phase === "ready" || phase === "installing" ? "account.update.ready" : "account.update.available");
  };
  // An older joined server has no task routes.
  const tasksAvailable = () => {
    const server = activeServer();
    return !server || server.kind === "local" || serverSupportsCapability(server, AGENT_TASKS_CAPABILITY);
  };
  const current = (): PageRailPage | null => {
    const page = windowPage.page();
    if (page === "agents") return layout.sidebarView();
    return page === "server-settings" ? null : page;
  };
  return (
    <PageRail
      hidden={props.hidden}
      current={current()}
      pinned={layout.railPinned()}
      onPinChange={layout.setRailPinned}
      usageRows={usageRows()}
      customAgentUsage={localAgentUsage()}
      onAgents={() => showSidebarView("agents")}
      onRoutines={whiloMode() === "dots" ? () => showSidebarView("routines") : undefined}
      // A joined server without workflows shows its notice on the page.
      onWorkflows={whiloMode() === "dots" ? () => windowPage.openWorkflows(null) : undefined}
      onSchedule={whiloMode() === "dots" ? windowPage.openSchedule : undefined}
      onTasks={whiloMode() === "dots" && tasksAvailable() ? windowPage.openTasks : undefined}
      onUsage={whiloMode() === "dots" ? windowPage.openUsage : undefined}
      // As on the web rail: Dots alone offers the cloud computer plans. `add` opens them when the
      // account can create a hosted server and the invite dialog otherwise.
      onCloud={whiloMode() === "dots" ? serverActions.add : undefined}
      onMarketplace={() => setSkillsMarketplaceOpen(true)}
      onSettings={(button) => (updateNotice() ? openAppSettings(button, "updates") : windowPage.openSettings(button))}
      settingsNotice={updateNotice()}
      modeToggle={<ModeToggle />}
      logo={logo()}
      help={
        <RailHelpMenu
          version={whatsNew.state.version}
          onOpenWhatsNew={whatsNew.reopen}
          onOpenLink={(destination) => void appPort().openExternal(destination)}
        />
      }
    />
  );
}
