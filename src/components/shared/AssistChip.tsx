import { Component, JSX } from "solid-js";

type Props = {
  label: string;
};

const AssistChip: Component<Props> = (props) => {
  return (
    <div class="flex h-8 select-none items-center justify-center gap-x-2 rounded-lg bg-light-surface-5 pl-2 pr-4 dark:border-dark-outline dark:bg-dark-surface-5">
      <div class="h-5 w-5 rounded-full bg-light-primary dark:bg-dark-primary"></div>
      <span class="min-w-[3rem] text-label-medium">{props.label}</span>
    </div>
  );
};

export default AssistChip;
