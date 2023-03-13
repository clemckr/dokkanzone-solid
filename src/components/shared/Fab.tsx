import { Component, JSX } from "solid-js";
import FilterIcon from "../icons/FilterIcon";

type Props = {
  onClick: JSX.EventHandler<HTMLButtonElement, MouseEvent>;
};

const Fab: Component<Props> = (props) => {
  return (
    <button
      onClick={props.onClick}
      class="flex h-14 w-14 items-center justify-center rounded-2xl bg-light-primary-container dark:bg-dark-primary-container"
    >
      <FilterIcon class="h-6 w-6 fill-light-on-primary-container dark:fill-dark-on-primary-container" />
    </button>
  );
};

export default Fab;
