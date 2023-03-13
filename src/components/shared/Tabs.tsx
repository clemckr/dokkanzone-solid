import { A } from "@solidjs/router";
import { Component, For, JSX } from "solid-js";

type Tab = {
  label: string;
  href: string;
};

type Props = {
  items: Tab[];
};

const Tabs: Component<Props> = (props) => {
  return (
    <nav class="flex h-12 w-full gap-x-8 overflow-x-auto border-b border-b-dark-surface-variant bg-light-surface dark:bg-dark-surface">
      <For each={props.items}>
        {(item) => (
          <A
            href={item.href}
            class="flex h-full items-center border-b-2 text-title-small"
            activeClass="border-light-primary text-light-primary dark:border-dark-primary dark:text-dark-primary"
            inactiveClass="border-transparent text-light-on-surface-variant dark:border-transparent dark:text-dark-on-surface-variant"
            end
            replace
            noScroll
          >
            {item.label}
          </A>
        )}
      </For>
    </nav>
  );
};

export default Tabs;
