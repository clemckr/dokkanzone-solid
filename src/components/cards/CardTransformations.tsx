import { cardsDic } from "@/store/cards.store";
import { useParams } from "@solidjs/router";
import { Component, createMemo, For, Show } from "solid-js";
import CardThumbnail from "./CardThumbnail";

const CardTransformations: Component = () => {
  const params = useParams<{ id: string }>();
  const card = createMemo(() => cardsDic()[+params.id]);
  const transformations = createMemo(() =>
    card().transformations.map((t) => ({ ...t, card: cardsDic()[t.card] }))
  );

  return (
    <>
      <section class="flex w-full flex-col gap-y-8">
        <For each={transformations()}>
          {(t) => (
            <div class="flex flex-col gap-y-4">
              <h2 class="text-title-medium">{t.card.name}</h2>
              <div class="flex gap-x-6">
                <div class="h-24 w-24 shrink-0">
                  <CardThumbnail id={t.card.id} />
                </div>
                <div>
                  <p class="mb-2 text-label-large">{t.name}</p>
                  <p class="text-body-medium">{t.condition}</p>
                </div>
              </div>
            </div>
          )}
        </For>
      </section>
    </>
  );
};

export default CardTransformations;
