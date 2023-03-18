import { Component, JSX } from "solid-js";

type Props = {
  label: string;
  name: string;
  checked: boolean;
  onChange: JSX.EventHandlerUnion<HTMLInputElement, Event>;
};

const ListItem: Component<Props> = (props) => {
  return (
    <li class="flex h-10 items-center gap-x-4 pr-6">
      <input
        type="checkbox"
        name={props.name}
        id={props.name}
        checked={props.checked}
        onChange={props.onChange}
        class="h-5 w-5 cursor-pointer accent-light-primary dark:accent-dark-primary"
      />
      <label
        for={props.name}
        class="flex h-full w-full cursor-pointer items-center truncate text-body-medium"
      >
        <span class="truncate">{props.label}</span>
      </label>
    </li>
  );
};

export default ListItem;
