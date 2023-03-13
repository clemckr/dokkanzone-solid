import { Component, JSX } from "solid-js";

type Props = {
  value: string;
  onInput: JSX.EventHandler<HTMLInputElement, Event>;
  placeholder?: string;
};

const TextField: Component<Props> = (props) => {
  return (
    <input
      class="h-12 w-full rounded border border-light-outline bg-transparent py-1 pl-4 text-body-large text-light-on-surface-variant outline-none focus:border-light-primary dark:border-dark-outline dark:text-dark-on-surface-variant dark:focus:border-dark-primary"
      onInput={props.onInput}
      placeholder={props.placeholder}
    ></input>
  );
};

export default TextField;
