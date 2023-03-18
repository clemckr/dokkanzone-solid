import { Component, JSX } from "solid-js";
import CloseIcon from "../icons/CloseIcon";

type Props = {
  label: string;
  onDelete: JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>;
};

const InputChip: Component<Props> = (props) => {
  return (
    <div class="flex h-8 w-fit min-w-fit select-none items-center justify-center rounded-lg border border-light-secondary-container bg-light-secondary-container pl-3 text-sm font-medium text-light-on-secondary-container dark:border-dark-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container">
      <span class="min-w-[3rem] truncate">{props.label}</span>
      <button class="h-full px-2" onClick={props.onDelete}>
        <CloseIcon class="h-[18px] w-[18px] fill-light-on-secondary-container dark:fill-dark-on-secondary-container" />
      </button>
    </div>
  );
};

export default InputChip;
