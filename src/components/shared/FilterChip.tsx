import { Component, JSX } from "solid-js";

type Props = {
  label: string;
  name: string;
  isChecked: boolean;
  onChange: JSX.EventHandlerUnion<HTMLInputElement, Event>;
};

const FilterChip: Component<Props> = (props) => {
  return (
    <div class="min-w-fit">
      <input
        type="checkbox"
        name={props.name}
        id={props.name}
        checked={props.isChecked}
        onChange={props.onChange}
        class="peer hidden"
      />
      <label
        for={props.name}
        class="flex h-8 w-fit min-w-[3rem] cursor-pointer select-none items-center justify-center rounded-lg border border-light-outline bg-transparent px-3 text-sm font-medium text-light-on-surface-variant peer-checked:border-light-secondary-container peer-checked:bg-light-secondary-container peer-checked:text-light-on-secondary-container dark:text-dark-on-surface-variant dark:peer-checked:border-dark-secondary-container dark:peer-checked:bg-dark-secondary-container dark:peer-checked:text-dark-on-secondary-container"
      >
        {props.label}
      </label>
    </div>
  );
};

export default FilterChip;
