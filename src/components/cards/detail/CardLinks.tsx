import { Link } from "@/types/entitities/Link";
import { Component, createSignal, For } from "solid-js";

type SelectableLinkLevel = 1 | 10;

type Props = {
  links: Link[];
};

const CardLinks: Component<Props> = (props) => {
  const [selectedLinkLevel, setSelectedLinkLevel] =
    createSignal<SelectableLinkLevel>(10);

  return (
    <section class="flex flex-col gap-y-2">
      {/* Title + Levels */}
      <div class="flex items-baseline gap-x-4">
        <h2 class="text-title-medium">Liens</h2>
        <div class="text-label-small">
          <button
            class={
              selectedLinkLevel() === 1
                ? "text-light-primary dark:text-dark-primary"
                : "text-light-on-surface dark:text-dark-on-surface"
            }
            onClick={() => setSelectedLinkLevel(1)}
          >
            Niveau 1
          </button>
          <span> - </span>
          <button
            class={
              selectedLinkLevel() === 10
                ? "text-light-primary dark:text-dark-primary"
                : "text-light-on-surface dark:text-dark-on-surface"
            }
            onClick={() => setSelectedLinkLevel(10)}
          >
            Niveau 10
          </button>
        </div>
      </div>
      {/* List */}
      <ul class="flex flex-col gap-y-2 text-body-medium">
        <For each={props.links}>
          {(link) => (
            <li>
              <span class="text-light-primary underline dark:text-dark-primary">
                {link.name}
              </span>
              <span> - </span>
              <span>
                {selectedLinkLevel() === 1
                  ? link.description
                  : link.maxDescription}
              </span>
            </li>
          )}
        </For>
      </ul>
    </section>
  );
};

export default CardLinks;
