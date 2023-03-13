import { Component, For, JSX } from "solid-js";

type Props = {
  buttons: {
    label: string;
    isActive: boolean;
    onClick: JSX.EventHandler<HTMLButtonElement, MouseEvent>;
  }[];
};

const SegmentedButton: Component<Props> = (props) => {
  return (
    <div class="flex rounded-full border border-light-outline dark:border-dark-outline">
      <For each={props.buttons}>
        {(btn) => (
          <button
            onClick={btn.onClick}
            class={`flex h-8 items-center justify-center border-r border-r-light-outline px-3 text-label-large  first:rounded-l-full last:rounded-r-full last:border-none dark:border-r-dark-outline ${
              btn.isActive
                ? "bg-light-secondary-container text-light-on-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container"
                : "bg-transparent text-light-on-surface dark:bg-transparent dark:text-dark-on-surface"
            }`}
          >
            {btn.label}
          </button>
        )}
      </For>
    </div>
  );
};

export default SegmentedButton;
