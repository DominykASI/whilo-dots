import type { AgentTask, AgentTasksSnapshot } from "@whilo/contracts/ipc";
import { taskTone } from "@whilo/team-client/agent-tasks";
import { Button } from "@whilo/ui";
import type { AgentProfile } from "@whilo/ui/data";
import { AgentTaskMark, agentTaskStatus } from "@whilo/ui/features/conversation/AgentTasks";
import { useText } from "@whilo/ui/text";
import { createEffect, createSignal, For, Show } from "solid-js";
import type { TasksSource } from "../tasks/tasks-port";
import { WebHostPage } from "./WebHostPage";

interface TopicGroup {
  agent: AgentProfile;
  tasks: AgentTask[];
}

/**
 * The Topics page of the web workspace: every thread (task) of every agent of the connected host,
 * grouped by agent. A row opens the agent's chat, where the thread lives. The data is the host's
 * own `agent-tasks-v1` routes through `TasksSource`; a host without them shows the honest empty
 * page, and the rail does not offer the page at all.
 */
export function WebTopicsPage(props: {
  serverId: string;
  hostName: string;
  agents: () => readonly AgentProfile[];
  source: TasksSource;
  onBack: () => void;
  onOpenAgent: (agentId: string) => void;
}) {
  const { t, format } = useText();
  const [state, setState] = createSignal<{
    loading: boolean;
    error: string | null;
    groups: TopicGroup[];
  }>({ loading: true, error: null, groups: [] });

  async function load() {
    setState((current) => ({ ...current, loading: true, error: null }));
    const agents = props.agents();
    const results = await Promise.all(
      agents.map(async (agent): Promise<{ agent: AgentProfile; tasks: AgentTask[] }> => {
        try {
          const snapshot: AgentTasksSnapshot = await props.source.list(agent.id, props.serverId);
          return { agent, tasks: snapshot.tasks };
        } catch {
          // One agent's failed read must not hide the others' topics.
          return { agent, tasks: [] };
        }
      }),
    );
    const groups = results
      .map((group) => ({
        agent: group.agent,
        tasks: group.tasks.filter((task) => task.closedAt === null),
      }))
      .filter((group) => group.tasks.length > 0);
    setState({ loading: false, error: null, groups });
  }

  createEffect(
    () => ({ serverId: props.serverId, agents: props.agents().length }),
    () => {
      void load();
      return props.source.onEvent(
        props.serverId,
        (event) => {
          if (event.type === "agent-tasks-changed") void load();
        },
        () => void load(),
      );
    },
  );

  const empty = () => !state().loading && state().groups.length === 0;
  return (
    <WebHostPage title={t("app.rail.topics")} hostName={props.hostName} onBack={props.onBack}>
      <Show when={state().loading}>
        <p class="web-topics-note">{t("webClient.topics.loading")}</p>
      </Show>
      <Show when={state().error}>{(error) => <p class="web-topics-note web-topics-error">{error()}</p>}</Show>
      <Show when={empty()}>
        <div class="web-topics-empty">
          <h3 class="web-topics-empty-title">{t("webClient.topics.empty")}</h3>
          <p class="web-topics-note">{t("webClient.topics.emptyHint")}</p>
        </div>
      </Show>
      <For each={state().groups}>
        {(group) => (
          <section class="web-topics-group" aria-label={group.agent.name}>
            <h3 class="web-topics-agent">{group.agent.name}</h3>
            <ul class="web-topics-list">
              <For each={group.tasks}>
                {(task) => (
                  <li>
                    <Button
                      type="button"
                      variant="ghost"
                      class="web-topics-row"
                      data-tone={taskTone(task)}
                      onClick={() => props.onOpenAgent(task.agentId)}
                    >
                      <AgentTaskMark task={task} decorative />
                      <span class="web-topics-title" title={task.title}>
                        {task.title}
                      </span>
                      <span class="web-topics-status">{agentTaskStatus(task, t)}</span>
                      <time class="web-topics-time" datetime={task.updatedAt}>
                        {format.date(new Date(task.updatedAt), { dateStyle: "medium" })}
                      </time>
                    </Button>
                  </li>
                )}
              </For>
            </ul>
          </section>
        )}
      </For>
    </WebHostPage>
  );
}
