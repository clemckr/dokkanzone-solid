import CardThumbnail from "@/components/cards/CardThumbnail";
import Header from "@/components/shared/Header";
import SegmentedButton from "@/components/shared/SegmentedButton";
import Tabs from "@/components/shared/Tabs";
import { cardsDic } from "@/store/cards.store";
import { getCardCollectionLabel } from "@/utils/cards/labels";
import { ASSETS_URL } from "@/utils/constants";
import { Outlet, useParams } from "@solidjs/router";
import { Component, createEffect, createMemo, Show } from "solid-js";
import { useCard } from "./CardProvider";

const formatDate = (date: string) => new Date(date).toLocaleDateString();

const CardPage: Component = () => {
  const params = useParams<{ id: string }>();
  const { selectedIsEza, setSelectedIsEza } = useCard();
  const card = createMemo(() => cardsDic()[+params.id]);
  const tabsItems = createMemo(() => {
    const items = [
      { label: "Carac.", href: `/cards/${card().id}` },
      { label: "Infos", href: `/cards/${card().id}/infos` },
    ];
    if (card().transformations.length > 0) {
      items.push({
        label: "Transfo.",
        href: `/cards/${card().id}/transformations`,
      });
    }
    if (card().unawakenedCards.length > 0 || card().awakenedCards.length > 0) {
      items.push({ label: "Éveils", href: `/cards/${card().id}/awakenings` });
    }
    return items;
  });

  createEffect(() => console.log(card()));

  return (
    <div>
      <div class="mb-8 flex flex-col gap-y-4">
        <div>
          <section class="mx-auto h-40 w-full bg-black md:h-48">
            <div
              class="mx-auto h-full w-full max-w-screen-2xl bg-cover bg-center"
              style={{
                "background-image": `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.6)), url(${ASSETS_URL}/character/card/${
                  card().resourceId
                }/card_${card().resourceId}_cutin.png)`,
              }}
            >
              <Header />
            </div>
          </section>
          <section class="relative mx-auto h-14 w-full max-w-screen-2xl px-4">
            <div class="absolute -top-14 left-4 h-28 w-28">
              <CardThumbnail id={card().id} />
            </div>
            <Show when={card().eza}>
              <div class="absolute right-4 flex h-full items-center">
                <SegmentedButton
                  buttons={[
                    {
                      label: "EZA",
                      isActive: selectedIsEza(),
                      onClick: () => setSelectedIsEza(true),
                    },
                    {
                      label: "Normal",
                      isActive: !selectedIsEza(),
                      onClick: () => setSelectedIsEza(false),
                    },
                  ]}
                />
              </div>
            </Show>
          </section>
        </div>
        <section class="mx-auto w-full max-w-screen-2xl px-4">
          <h1 class="text-headline-small">{card().name}</h1>
        </section>
      </div>

      <div class="mx-auto flex w-full max-w-screen-2xl pb-4">
        <aside class="sticky top-4 hidden w-72 shrink-0 flex-col gap-y-8 self-start px-4 md:flex lg:w-80 xl:w-96">
          <section>
            {/* CardImage */}
            <div class="relative w-full rounded">
              <img
                src={`${ASSETS_URL}/character/card/${card().resourceId}/card_${
                  card().resourceId
                }_bg.png`}
                alt="bg"
                class="top-0 rounded"
              />
              <img
                src={`${ASSETS_URL}/character/card/${card().resourceId}/card_${
                  card().resourceId
                }_character.png`}
                alt="character"
                class="absolute top-0 z-10 rounded"
              />
              <img
                src={`${ASSETS_URL}/character/card/${card().resourceId}/card_${
                  card().resourceId
                }_effect.png`}
                alt="effect"
                class="absolute top-0 z-20 rounded"
              />
            </div>
          </section>
          <section class="flex flex-col gap-y-2">
            <h2 class="text-title-medium">Date de sortie</h2>
            <p class="text-body-medium">
              {selectedIsEza() && card().eza !== null
                ? formatDate(card().eza!.date)
                : formatDate(card().date)}
            </p>
          </section>
          <section class="flex flex-col gap-y-2">
            <h2 class="text-title-medium">Collection</h2>
            <p class="text-body-medium">
              {getCardCollectionLabel(card().collection)}
            </p>
          </section>
        </aside>

        <main class="flex min-w-0 flex-1 flex-col gap-y-8">
          <div class="sticky top-0 z-[100] w-full self-start bg-light-surface px-4 dark:bg-dark-surface">
            <Tabs items={tabsItems()} />
          </div>

          <div class="flex flex-col gap-y-8 px-4">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default CardPage;
