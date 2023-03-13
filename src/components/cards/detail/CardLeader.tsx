import { Eza, Skill } from "@/types/entitities/Card";
import { Component } from "solid-js";

type Props = {
  isEza: boolean;
  leader: Skill;
  eza: Eza | null;
};

const CardLeader: Component<Props> = (props) => {
  return (
    <section class="flex flex-col gap-y-2">
      <h2 class="text-title-medium">Leader</h2>
      <h3 class="text-label-large text-light-primary dark:text-dark-primary">
        {props.isEza === true && props.eza !== null
          ? props.eza.leader.name
          : props.leader.name}
      </h3>
      <p class="text-body-medium">
        {props.isEza === true && props.eza !== null
          ? props.eza.leader.description
          : props.leader.description}
      </p>
    </section>
  );
};

export default CardLeader;
