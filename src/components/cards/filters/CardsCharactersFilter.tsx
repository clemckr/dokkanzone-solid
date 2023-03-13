import ListItem from "@/components/shared/ListItem";
import TextField from "@/components/shared/TextField";
import { cardsFilter, characters, setCardsFilter } from "@/store/cards.store";
import { Component, createSignal, For, JSX } from "solid-js";

type Props = {
  isLimitedHeight?: boolean;
};

const CardsCharactersFilter: Component<Props> = (props) => {
  const [search, setSearch] = createSignal("");

  const handleCharactersChange = (character: string) => {
    setCardsFilter("characters", (chars) =>
      chars.includes(character)
        ? chars.filter((c) => c !== character)
        : [...chars, character]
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
            each={characters()
              .filter((c) => c.toLowerCase().includes(search().toLowerCase()))
              .sort(
                (a, b) =>
                  (cardsFilter.characters.includes(a) ? -1 : 1) -
                    (cardsFilter.characters.includes(b) ? -1 : 1) ||
                  a.localeCompare(b)
              )}
          >
            {(character) => (
              <ListItem
                name={`character-${character.replaceAll(" ", "-")}`}
                label={character}
                checked={cardsFilter.characters.includes(character)}
                onChange={() => handleCharactersChange(character)}
              />
            )}
          </For>
        </ul>
      </div>
    </div>
  );
};

export default CardsCharactersFilter;
