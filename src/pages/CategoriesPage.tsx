import CardsFilters from "@/components/cards/CardsFilter";
import CardsFiltersDesktop from "@/components/cards/CardsFiltersDesktop";
import CardsList from "@/components/cards/CardsList";
import CloseIcon from "@/components/icons/CloseIcon";
import Fab from "@/components/shared/Fab";
import Header from "@/components/shared/Header";
import SearchField from "@/components/shared/SearchField";
import Select from "@/components/shared/Select";
import { cards, cardsFilter, setCardsFilter } from "@/store/cards.store";
import { CardsFilterSortValue } from "@/types/CardsFilter";
import { filterCard } from "@/utils/cards/filters";
import { sortCardByDate, sortCardByEzaDate } from "@/utils/cards/sorts";
import { createDebouncedMemo } from "@solid-primitives/memo";
import {
  Component,
  createEffect,
  createMemo,
  createSignal,
  JSX,
  onCleanup,
} from "solid-js";

const CategoriesPage: Component = () => {
  const [isFiltersOpen, setIsFiltersOpen] = createSignal(false);
  const [scrollY, setScrollY] = createSignal(0);
  const [isHeaderVisible, setIsHeaderVisible] = createSignal(true);
  const [search, setSearch] = createSignal(cardsFilter.name ?? "");
  const debouncedSearch = createDebouncedMemo(() => search(), 200);

  createEffect(() =>
    setCardsFilter((f) => ({ ...f, name: debouncedSearch() }))
  );

  createEffect(() => {
    if (isFiltersOpen()) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  });

  const filteredCards = createMemo(() => {
    const c = cards();
    if (c === undefined) return [];
    return c
      .filter((card) => filterCard(card, cardsFilter))
      .sort((a, b) => {
        switch (cardsFilter.sort.value) {
          case "date":
            return cardsFilter.sort.order === "asc"
              ? sortCardByDate(a, b)
              : sortCardByDate(b, a);
          default:
            return cardsFilter.sort.order === "asc"
              ? sortCardByEzaDate(a, b)
              : sortCardByEzaDate(b, a);
        }
      });
  });

  const handleScroll = () => {
    if (window.scrollY <= 152) {
      setIsHeaderVisible(true);
    } else if (isHeaderVisible() && window.scrollY > scrollY()) {
      // Scroll Down
      setIsHeaderVisible(false);
    } else if (!isHeaderVisible() && window.scrollY < scrollY()) {
      // Scroll Up
      setIsHeaderVisible(true);
    }
    setScrollY(window.scrollY);
  };
  window.addEventListener("scroll", handleScroll);

  onCleanup(() => window.removeEventListener("scroll", handleScroll));

  const handleSearchChange: JSX.EventHandler<HTMLInputElement, Event> = (e) => {
    setSearch(e.currentTarget.value);
  };

  return (
    <div class="mx-auto flex max-w-screen-2xl flex-col gap-y-4 px-4 pb-20 lg:pb-0">
      {/* Header */}
      <div
        class={`fixed top-0 left-0 z-40 flex h-[152px] w-full flex-col items-center bg-light-surface duration-medium2 ease-standard dark:bg-dark-surface ${
          isHeaderVisible() ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <Header />
        <div class="mx-auto w-full max-w-screen-2xl px-4">
          <SearchField
            name="search"
            label="Recherche"
            value={search()}
            onInput={handleSearchChange}
            onClear={() => setSearch("")}
          />
        </div>
      </div>

      <div class="h-[152px]"></div>

      <div class="flex w-full gap-x-4">
        {/* Filters Desktop */}
        <div
          class={`sticky hidden w-full self-start overflow-y-auto py-2 duration-medium2 ease-standard lg:block lg:w-96 ${
            isHeaderVisible()
              ? "top-[168px] lg:max-h-[calc(100dvh_-_168px)]"
              : "top-4 lg:max-h-[calc(100dvh_-_16px)]"
          }`}
        >
          <CardsFiltersDesktop />
        </div>
        {/* Cards */}
        <div class="flex grow flex-col gap-y-4">
          <div class="flex justify-between px-4">
            <h3 class="text-title-medium">
              {filteredCards().length} résultats
            </h3>
            <Select
              label="Trier par"
              name="sort"
              value={cardsFilter.sort.value}
              onInput={(e) =>
                setCardsFilter(
                  "sort",
                  "value",
                  e.currentTarget.value as CardsFilterSortValue
                )
              }
              options={[
                { label: "Date (Eza)", value: "date-eza" },
                { label: "Date", value: "date" },
              ]}
            />
          </div>
          <CardsList cards={filteredCards()} />
        </div>
      </div>

      {/* Filters */}
      <div
        class={`fixed bottom-0 left-0 z-50 w-full bg-light-surface dark:bg-dark-surface ${
          isFiltersOpen() ? "block" : "hidden"
        }`}
      >
        <CardsFilters onClose={() => setIsFiltersOpen(false)} />
      </div>

      {/* FAB */}
      <div class="fixed bottom-4 right-4 lg:hidden">
        <Fab onClick={() => setIsFiltersOpen(true)} />
      </div>
    </div>
  );
};

export default CategoriesPage;
