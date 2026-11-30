import type { JSX } from "@solidjs/web";
import { ArrowLeft, IconButton } from "@whilo/ui";
import { useText } from "@whilo/ui/text";
import { Show } from "solid-js";

/**
 * The frame of a host or account page of the web workspace: a back button, the page title, the host
 * name when the page belongs to one host, and one centered readable column. The Tasks page keeps its
 * own frame because its list and its side panel share a row.
 */
export function WebHostPage(props: {
  title: string;
  /** The name of the host the page reads, after a slash in the title. */
  hostName?: string | undefined;
  onBack: () => void;
  children: JSX.Element;
}) {
  const { t } = useText();
  return (
    <section class="web-host-page" aria-label={props.title}>
      <div class="web-host-page-scroll">
        <div class="web-host-page-column">
          <header class="web-host-page-header">
            <IconButton variant="ghost" label={t("common.back")} onClick={props.onBack}>
              <ArrowLeft />
            </IconButton>
            <h2 class="web-host-page-title" tabindex={-1}>
              {props.title}
              <Show when={props.hostName}>
                {(host) => (
                  <>
                    {" "}
                    <span aria-hidden="true">/</span> <span>{host()}</span>
                  </>
                )}
              </Show>
            </h2>
          </header>
          {props.children}
        </div>
      </div>
    </section>
  );
}
