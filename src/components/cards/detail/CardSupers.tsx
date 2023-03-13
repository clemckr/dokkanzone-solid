import { Eza, SuperAttack } from "@/types/entitities/Card";
import { Component, For, Show } from "solid-js";

type Props = {
  isEza: boolean;
  supers: SuperAttack[];
  eza: Eza | null;
};

const CardSupers: Component<Props> = (props) => {
  return (
    <section class="flex flex-col gap-y-2">
      <h2 class="text-title-medium">Attaques spé.</h2>
      <For
        each={
          props.isEza === true && props.eza !== null
            ? props.eza.supers
            : props.supers
        }
      >
        {(s) => (
          <div class="flex flex-col gap-y-1">
            <h3 class="text-label-large text-light-primary dark:text-dark-primary">
              {`(${s.ki}) ${s.name}`}
            </h3>
            <p class="text-body-medium">{s.description}</p>
            <Show when={s.condition !== null}>
              <span class="text-body-small text-dark-on-surface/75">
                {s.condition}
              </span>
            </Show>
          </div>
        )}
      </For>
    </section>
  );
};

export default CardSupers;
