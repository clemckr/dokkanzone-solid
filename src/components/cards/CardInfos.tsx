import { cardsDic } from "@/store/cards.store";
import { ASSETS_URL } from "@/utils/constants";
import { useParams } from "@solidjs/router";
import { Component, createMemo, For, Show } from "solid-js";
import CardThumbnail from "./CardThumbnail";
import { useCard } from "@/pages/CardProvider";
import { getCardCollectionLabel } from "@/utils/cards/labels";

const formatDate = (date: string) => new Date(date).toLocaleDateString();

const CardInfos: Component = () => {
  const params = useParams<{ id: string }>();
  const { selectedIsEza } = useCard();
  const card = createMemo(() => cardsDic()[+params.id]);

  return (
    <>
      {/* Date */}
      <section class="flex flex-col gap-y-2">
        <h2 class="text-title-medium">Date de sortie</h2>
        <p class="text-body-medium">
          {selectedIsEza() && card().eza !== null
            ? formatDate(card().eza!.date)
            : formatDate(card().date)}
        </p>
      </section>

      {/* Collection */}
      <section class="flex flex-col gap-y-2">
        <h2 class="text-title-medium">Collection</h2>
        <p class="text-body-medium">
          {getCardCollectionLabel(card().collection)}
        </p>
      </section>

      {/* Partners */}
      <section class="flex w-full flex-col gap-y-4">
        <h2 class="text-title-medium">Partenaires</h2>
        <div class="grid grid-cols-fill-16 gap-6 lg:grid-cols-fill-20">
          <For each={card().partners}>{(id) => <CardThumbnail id={id} />}</For>
        </div>
      </section>

      {/* Summons */}
      <Show when={card().collection !== "F2P"}>
        <section class="flex w-full flex-col gap-y-4">
          <h2 class="text-title-medium">Portails</h2>
          <div class="flex gap-x-4 overflow-x-auto pb-1">
            <div class="aspect-[4/3] h-48 rounded bg-light-on-surface/10 dark:bg-dark-on-surface/10"></div>
            <div class="aspect-[4/3] h-48 rounded bg-light-on-surface/10 dark:bg-dark-on-surface/10"></div>
            <div class="aspect-[4/3] h-48 rounded bg-light-on-surface/10 dark:bg-dark-on-surface/10"></div>
            <div class="aspect-[4/3] h-48 rounded bg-light-on-surface/10 dark:bg-dark-on-surface/10"></div>
          </div>
        </section>
      </Show>
      <Show when={card().event !== null}>
        <section class="flex w-full flex-col gap-y-4">
          <h2 class="text-title-medium">Event</h2>
          <div class="flex gap-x-4 overflow-x-auto pb-1">
            <img
              src={`${ASSETS_URL}/events/${card().event}/event_${
                card().event
              }_event.png`}
              alt="Event"
              class="max-h-64 rounded"
            />
          </div>
        </section>
      </Show>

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
