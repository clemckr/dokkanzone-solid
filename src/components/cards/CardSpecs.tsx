import { useCard } from "@/pages/CardProvider";
import { cardsDic } from "@/store/cards.store";
import { categoriesDic } from "@/store/categories.store";
import { linksDic } from "@/store/links.store";
import { useParams } from "@solidjs/router";
import { Component, createMemo, Show } from "solid-js";
import CardConditionSkill from "./detail/CardConditionSkill";
import CardCategories from "./detail/CardCategories";
import CardLeader from "./detail/CardLeader";
import CardLinks from "./detail/CardLinks";
import CardPassive from "./detail/CardPassive";
import CardStats from "./detail/CardStats";
import CardSupers from "./detail/CardSupers";

const CardSpecs: Component = () => {
  const params = useParams<{ id: string }>();
  const card = createMemo(() => cardsDic()[+params.id]);
  const links = createMemo(() => card().links.map((link) => linksDic()[link]));
  const categories = createMemo(() =>
    card().categories.map((cat) => categoriesDic()[cat])
  );

  const { selectedIsEza } = useCard();

  return (
    <>
      {/* Stats */}
      <CardStats
        stats={
          card().awakened?.stats !== undefined
            ? card().awakened!.stats
            : card().stats
        }
        potentialStats={
          card().awakened?.potentialStats
            ? card().awakened?.potentialStats!
            : card().potentialStats
        }
      />

      {/* Leader */}
      <CardLeader
        isEza={selectedIsEza()}
        leader={card().leader}
        eza={card().eza}
      />

      {/* Supers */}
      <CardSupers
        isEza={selectedIsEza()}
        supers={card().supers}
        eza={card().eza}
      />

      {/* Active */}
      <Show when={card().active !== null}>
        <CardConditionSkill skill={card().active!} name="Actif" />
      </Show>

      {/* Standby */}
      <Show when={card().standby !== null}>
        <CardConditionSkill skill={card().standby!} name="Standby" />
      </Show>

      {/* Finish */}
      <Show when={card().finish !== null}>
        <CardConditionSkill skill={card().finish!} name="Finish" />
      </Show>

      {/* Passive */}
      <CardPassive
        isEza={selectedIsEza()}
        passive={card().passive}
        eza={card().eza}
      />

      {/* Links */}
      <Show when={links().length !== 0}>
        <CardLinks links={links()} />
      </Show>

      {/* Links */}
      <Show when={categories().length !== 0}>
        <CardCategories categories={categories()} />
      </Show>
    </>
  );
};

export default CardSpecs;
