import { ActiveSkill, Eza, Skill } from "@/types/entitities/Card";
import { Component } from "solid-js";

type Props = {
  active: ActiveSkill;
};

const CardActive: Component<Props> = (props) => {
  return (
    <section class="flex flex-col gap-y-2">
      <h2 class="text-title-medium">Actif</h2>
      <h3 class="text-label-large text-light-primary dark:text-dark-primary">
        {props.active.name}
      </h3>
      <div>
        <p class="text-body-medium">{props.active.description}</p>
        <span class="text-body-small text-light-on-surface/75 dark:text-dark-on-surface/75">
          {props.active.condition}
        </span>
      </div>
    </section>
  );
};

export default CardActive;
