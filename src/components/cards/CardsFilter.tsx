import {
  cardsFilter,
  emptyCardsFilter,
  setCardsFilter,
} from "@/store/cards.store";
import { categoriesDic } from "@/store/categories.store";
import { Component, createSignal, For, JSX } from "solid-js";
import BackIcon from "../icons/BackIcon";
import CloseIcon from "../icons/CloseIcon";
import FilterChip from "../shared/FilterChip";
import InputChip from "../shared/InputChip";
import CardsCategoriesFilter from "./filters/CardsCategoriesFilter";
import CardsCharactersFilter from "./filters/CardsCharactersFilter";
import CardsClassesFilter from "./filters/CardsClassFilter";
import CardsCollectionsFilter from "./filters/CardsCollectionsFilter";
import CardsOthersFilter from "./filters/CardsOthersFilter";
import CardsRaritiesFilter from "./filters/CardsRaritiesFilter";
import CardsTypesFilter from "./filters/CardsTypesFilter";
import CardsYearsFilter from "./filters/CardsYearsFilter";

type Props = {
  onClose: JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>;
};

const CardsFilters: Component<Props> = (props) => {
  const [currPage, setCurrPage] = createSignal<
    "all" | "characters" | "categories"
  >("all");

  const handleCharacterDelete = (character: string) => {
    setCardsFilter("characters", (characters) =>
      characters.filter((c) => c !== character)
    );
  };

  const handleCategoryDelete = (catId: number) => {
    setCardsFilter("categories", "ids", (ids) =>
      ids.filter((i) => i !== catId)
    );
  };

  const handleAllClear = () => {
    setCardsFilter(emptyCardsFilter);
  };

  const handleCharactersClear = () => {
    setCardsFilter("characters", []);
  };

  const handleCategoriesClear = () => {
    setCardsFilter("categories", "ids", []);
  };

  return (
    <div class="relative h-[100dvh]">
      <header class="flex h-16 w-full items-center bg-light-surface dark:bg-dark-surface">
        <div class="flex w-full justify-start">
          <button
            onClick={props.onClose}
            class="flex h-12 w-12 items-center justify-center"
          >
            <CloseIcon class="h-6 w-6 fill-light-on-surface dark:fill-dark-on-surface" />
          </button>
        </div>
        <h1 class="text-title-large">Filtres</h1>
        <div class="flex w-full justify-end">
          <button
            class="h-12 min-w-[3rem] px-4 text-xs font-medium"
            onClick={handleAllClear}
          >
            Effacer
          </button>
        </div>
      </header>

      <main class="relative px-4">
        <div class="flex flex-col gap-y-8">
          {/* Characters */}
          <div class="flex flex-col gap-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-title-medium">Personnages</h3>
              <button
                onClick={() => setCurrPage("characters")}
                class="text-label-small"
              >
                voir tout {">"}
              </button>
            </div>
            <div class="flex gap-x-2 overflow-x-auto">
              <For each={cardsFilter.characters} fallback={<span>Aucun</span>}>
                {(character) => (
                  <InputChip
                    label={character}
                    onDelete={() => handleCharacterDelete(character)}
                  />
                )}
              </For>
            </div>
          </div>
          {/* Types */}
          <div class="flex flex-col gap-y-3">
            <h3 class="text-title-medium">Types</h3>
            <div class="flex flex-col gap-y-4">
              <CardsTypesFilter />
              <CardsClassesFilter />
            </div>
          </div>
          {/* Rarities */}
          <div class="flex flex-col gap-y-3">
            <h3 class="text-title-medium">Raretés</h3>
            <div class="flex flex-col gap-y-4">
              <CardsRaritiesFilter />
              <CardsCollectionsFilter />
            </div>
          </div>
          {/* Others */}
          <div class="flex flex-col gap-y-3">
            <h3 class="text-title-medium">Autres</h3>
            <CardsOthersFilter />
          </div>
          {/* Categories */}
          <div class="flex flex-col gap-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-title-medium">Catégories</h3>
              <button
                onClick={() => setCurrPage("categories")}
                class="text-label-small"
              >
                voir tout {">"}
              </button>
            </div>
            <div class="flex gap-x-2 overflow-x-auto">
              <For
                each={cardsFilter.categories.ids}
                fallback={<span>Aucune</span>}
              >
                {(catId) => (
                  <InputChip
                    label={categoriesDic()[catId].name}
                    onDelete={() => handleCategoryDelete(catId)}
                  />
                )}
              </For>
            </div>
          </div>
          {/* Years */}
          <div class="flex flex-col gap-y-3">
            <h3 class="text-title-medium">Autres</h3>
            <CardsYearsFilter />
          </div>
        </div>
      </main>

      {/* Characters Page */}
      <div
        class={`absolute top-0 left-0 h-full w-full bg-light-surface duration-medium2 ease-standard dark:bg-dark-surface ${
          currPage() === "characters" ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header class="sticky top-0 flex h-16 w-full items-center bg-light-surface dark:bg-dark-surface">
          <div class="flex w-full justify-start">
            <button
              onClick={() => setCurrPage("all")}
              class="flex h-12 w-12 items-center justify-center"
            >
              <BackIcon class="h-6 w-6 fill-light-on-surface dark:fill-dark-on-surface" />
            </button>
          </div>
          <h1 class="text-title-large">Personnages</h1>
          <div class="flex w-full justify-end">
            <button
              class="h-12 min-w-[3rem] px-4 text-xs font-medium"
              onClick={handleCharactersClear}
            >
              Effacer
            </button>
          </div>
        </header>

        <main class="relative p-4">
          <CardsCharactersFilter />
        </main>
      </div>

      {/* Categories Page */}
      <div
        class={`absolute top-0 left-0 h-full w-full bg-light-surface duration-medium2 ease-standard dark:bg-dark-surface ${
          currPage() === "categories" ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header class="sticky top-0 flex h-16 w-full items-center bg-light-surface dark:bg-dark-surface">
          <div class="flex w-full justify-start">
            <button
              onClick={() => setCurrPage("all")}
              class="flex h-12 w-12 items-center justify-center"
            >
              <BackIcon class="h-6 w-6 fill-light-on-surface dark:fill-dark-on-surface" />
            </button>
          </div>
          <h1 class="text-title-large">Catégories</h1>
          <div class="flex w-full justify-end">
            <button
              class="h-12 min-w-[3rem] px-4 text-xs font-medium"
              onClick={handleCategoriesClear}
            >
              Effacer
            </button>
          </div>
        </header>

        <main class="relative p-4">
          <CardsCategoriesFilter />
        </main>
      </div>
    </div>
  );
};

export default CardsFilters;
