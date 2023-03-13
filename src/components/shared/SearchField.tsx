import { Component, createMemo, JSX } from "solid-js";
import CancelIcon from "../icons/CancelIcon";
import SearchIcon from "../icons/SearchIcon";

type Props = {
  name: string;
  label: string;
  value: string;
  onInput: JSX.EventHandler<HTMLInputElement, Event>;
  onClear: JSX.EventHandler<HTMLButtonElement, MouseEvent>;
};

const SearchField: Component<Props> = (props) => {
  const handleClear: JSX.EventHandler<HTMLButtonElement, MouseEvent> = (e) => {
    props.onClear(e);
  };
  const isEmpty = createMemo(() => props.value.length === 0);

  return (
    <div class="relative flex h-14 w-full items-center rounded-t bg-light-surface-variant py-1 dark:bg-dark-surface-variant">
      <div class="flex h-12 w-12 items-center justify-center">
        <SearchIcon class="h-6 w-6 fill-light-on-surface-variant dark:fill-dark-on-surface-variant" />
      </div>
      <input
        type="text" // search
        name={props.name}
        id={props.name}
        value={props.value}
        onInput={props.onInput}
        class="peer h-10 flex-1 bg-transparent pt-4 text-body-large text-light-on-surface caret-light-primary outline-none placeholder:text-light-on-surface-variant dark:text-dark-on-surface dark:caret-dark-primary dark:placeholder:text-dark-on-surface-variant"
      />
      <button
        onClick={handleClear}
        class="flex h-12 w-12 items-center justify-center"
      >
        <CancelIcon
          class={`h-6 w-6 fill-light-on-surface-variant dark:fill-dark-on-surface-variant ${
            isEmpty() ? "hidden" : ""
          }`}
        />
      </button>
      <label
        for={props.name}
        class={`absolute left-12 top-4 origin-top-left select-none text-light-on-surface-variant transition-all duration-200 peer-focus:-translate-y-2 peer-focus:cursor-auto peer-focus:text-body-small peer-focus:text-light-primary dark:text-dark-on-surface-variant dark:peer-focus:text-dark-primary ${
          isEmpty()
            ? "cursor-text text-body-large"
            : "-translate-y-2 cursor-auto text-body-small"
        }`}
      >
        {props.label}
      </label>
      <div class="absolute bottom-0 left-0 h-[1px] w-full bg-light-on-surface-variant transition-all duration-200 peer-focus:scale-y-[2] peer-focus:bg-light-primary dark:bg-dark-on-surface-variant dark:peer-focus:bg-dark-primary"></div>
    </div>
  );
};

export default SearchField;
