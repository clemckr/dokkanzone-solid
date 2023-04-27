import { ConditionSkill, Eza, Skill } from "@/types/entitities/Card";
import { Component } from "solid-js";

type Props = {
  skill: ConditionSkill;
  name: string;
};

const CardConditionSkill: Component<Props> = (props) => {
  return (
    <section class="flex flex-col gap-y-2">
      <h2 class="text-title-medium">{props.name}</h2>
      <h3 class="text-label-large text-light-primary dark:text-dark-primary">
        {props.skill.name}
      </h3>
      <div>
        <p class="text-body-medium">{props.skill.description}</p>
        <span class="text-body-small text-light-on-surface/75 dark:text-dark-on-surface/75">
          {props.skill.condition}
        </span>
      </div>
    </section>
  );
};

export default CardConditionSkill;
