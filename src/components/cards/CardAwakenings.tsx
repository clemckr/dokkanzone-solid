import { cardsDic } from "@/store/cards.store";
import { useParams } from "@solidjs/router";
import { Component, createEffect, createMemo, For, Show } from "solid-js";
import CardThumbnail from "./CardThumbnail";

const CardAwakenings: Component = () => {
  const params = useParams<{ id: string }>();
  const card = createMemo(() => cardsDic()[+params.id]);
  const unawakenedCards = createMemo(() =>
    card()
      .unawakenedCards.filter((c) => c.type === "D")
      .map((c) => cardsDic()[c.card])
  );
  const awakenedCards = createMemo(() =>
    card()
      .awakenedCards.filter((c) => c.type === "D")
      .map((c) => cardsDic()[c.card])
  );

  return (
    <>
      <section class="flex w-full flex-col gap-y-8">
        <Show when={unawakenedCards().length > 0}>
          <For each={unawakenedCards()}>
            {(c) => (
              <div class="flex flex-col gap-y-4">
                <h2 class="text-title-medium">{c.name}</h2>
                <div class="flex gap-x-6">
                  <div class="h-24 w-24 shrink-0">
                    <CardThumbnail id={c.id} />
                  </div>
                </div>
              </div>
            )}
          </For>
        </Show>
        <div class="flex flex-col gap-y-4">
          <h2 class="text-title-medium">{card().name}</h2>
          <div class="flex gap-x-6">
            <div class="h-24 w-24 shrink-0">
              <CardThumbnail id={card().id} />
            </div>
          </div>
        </div>
        <Show when={awakenedCards().length > 0}>
          <For each={awakenedCards()}>
            {(c) => (
              <div class="flex flex-col gap-y-4">
                <h2 class="text-title-medium">{c.name}</h2>
                <div class="flex gap-x-6">
                  <div class="h-24 w-24 shrink-0">
                    <CardThumbnail id={c.id} />
                  </div>
                </div>
              </div>
            )}
          </For>
        </Show>
      </section>
    </>
  );
};

export default CardAwakenings;
