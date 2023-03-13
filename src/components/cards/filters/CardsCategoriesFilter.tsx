import ListItem from "@/components/shared/ListItem";
import TextField from "@/components/shared/TextField";
import { cardsFilter, setCardsFilter } from "@/store/cards.store";
import { categories } from "@/store/categories.store";
import { Component, createSignal, For, JSX } from "solid-js";

type Props = {
  isLimitedHeight?: boolean;
};

const CardsCategoriesFilter: Component<Props> = (props) => {
  const [search, setSearch] = createSignal("");

  const handleCategoriesIdChange = (categoryId: number) => {
    setCardsFilter("categories", "ids", (ids) =>
      ids.includes(categoryId)
        ? ids.filter((c) => c !== categoryId)
        : [...ids, categoryId]
    );
  };

  const handleSearchChange: JSX.EventHandler<HTMLInputElement, Event> = (e) => {
    setSearch(e.currentTarget.value);
  };

  return (
    <div class="flex flex-col gap-y-2">
      <div class="pr-2">
        <TextField
          placeholder="Rechercher"
          value={search()}
          onInput={handleSearchChange}
        />
      </div>
      <div class="flex gap-x-2">
        <ul
          class={`w-full overflow-y-auto ${
            props.isLimitedHeight ? "h-56" : "h-[calc(100dvh_-_10rem)]"
          }`}
        >
          <For
            each={categories()
              ?.filter((c) =>
                c.name.toLowerCase().includes(search().toLowerCase())
              )
              .sort(
                (a, b) =>
                  (cardsFilter.categories.ids.includes(a.id) ? -1 : 1) -
                    (cardsFilter.categories.ids.includes(b.id) ? -1 : 1) ||
                  b.order - a.order
              )}
          >
            {(category) => (
              <ListItem
                name={`category-${category.id}`}
                label={category.name}
                checked={cardsFilter.categories.ids.includes(category.id)}
                onChange={() => handleCategoriesIdChange(category.id)}
              />
            )}
          </For>
        </ul>
      </div>
    </div>
  );
};

export default CardsCategoriesFilter;
