import { cardsDic } from "@/store/cards.store";
import { useParams } from "@solidjs/router";
import { Component, createMemo, For, Show } from "solid-js";
import CardThumbnail from "./CardThumbnail";

const formatDate = (date: string) => new Date(date).toLocaleDateString();

const CardInfos: Component = () => {
  const params = useParams<{ id: string }>();
  const card = createMemo(() => cardsDic()[+params.id]);

  return (
    <>
      {/* Partners */}
      <section class="flex w-full flex-col gap-y-4">
        <h2 class="text-title-medium">Partenaires</h2>
        <div class="grid grid-cols-fill-16 gap-6 lg:grid-cols-fill-20">
          <For each={card().partners}>{(id) => <CardThumbnail id={id} />}</For>
        </div>
      </section>

      {/* Summons */}
      <section class="flex w-full flex-col gap-y-4">
        <h2 class="text-title-medium">Portails</h2>
        <div class="flex gap-x-4 overflow-x-auto pb-1">
          <div class="aspect-[4/3] h-48 rounded bg-light-on-surface/10 dark:bg-dark-on-surface/10"></div>
          <div class="aspect-[4/3] h-48 rounded bg-light-on-surface/10 dark:bg-dark-on-surface/10"></div>
          <div class="aspect-[4/3] h-48 rounded bg-light-on-surface/10 dark:bg-dark-on-surface/10"></div>
          <div class="aspect-[4/3] h-48 rounded bg-light-on-surface/10 dark:bg-dark-on-surface/10"></div>
        </div>
      </section>

      {/* Raise */}
      <Show
        when={
          card().canRaiseCards.length > 0 || card().raisedByCards.length > 0
        }
      >
        <section class="flex w-full flex-col gap-y-4">
          <h2 class="text-title-medium">
            {card().canRaiseCards.length > 0
              ? "Cartes dont l'attaque spé. peut être augmentée"
              : "Cartes permettant d'augmenter l'attaque spé."}
          </h2>
          <div class="grid grid-cols-fill-16 gap-6 lg:grid-cols-fill-20">
            <For
              each={
                card().canRaiseCards.length > 0
                  ? card().canRaiseCards
                  : card().raisedByCards
              }
            >
              {(id) => <CardThumbnail id={id} />}
            </For>
          </div>
        </section>
      </Show>
    </>
  );
};

export default CardInfos;
