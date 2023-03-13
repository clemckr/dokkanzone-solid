import { Component, For, JSX } from "solid-js";

type Props = {
  name: string;
  label: string;
  value: string | number;
  options: { value: string | number; label: string }[];
  onInput: JSX.EventHandler<HTMLSelectElement, Event>;
};

const Select: Component<Props> = (props) => {
  return (
    <select
      name={props.name}
      id={props.name}
      value={props.value}
      onInput={props.onInput}
      class="bg-light-surface pr-2 text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface"
    >
      <For each={props.options}>
        {(option) => <option value={option.value}>{option.label}</option>}
      </For>
    </select>
  );
};

export default Select;
