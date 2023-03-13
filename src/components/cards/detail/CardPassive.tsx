import { Eza, PassiveSkill } from "@/types/entitities/Card";
import { Component, For } from "solid-js";

type Props = {
  isEza: boolean;
  passive: PassiveSkill;
  eza: Eza | null;
};

const CardPassive: Component<Props> = (props) => {
  return (
    <section class="flex flex-col gap-y-2">
      <h2 class="text-title-medium">Passif</h2>
      <h3 class="text-label-large text-light-primary dark:text-dark-primary">
        {props.isEza === true && props.eza !== null
          ? props.eza.passive.name
          : props.passive.name}
      </h3>
      <ul class="flex list-outside list-disc flex-col gap-y-2 pl-4 text-body-medium">
        <For
          each={
            props.isEza === true && props.eza !== null
              ? props.eza.passive.effects
              : props.passive.effects
          }
        >
          {(e) => <li class="first-letter:capitalize">{e}</li>}
        </For>
      </ul>
    </section>
  );
};

export default CardPassive;
