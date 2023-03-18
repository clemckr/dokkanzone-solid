import { CardsFilter } from "@/types/CardsFilter";
import { Card } from "@/types/entitities/Card";
import { sortCardByEzaDate, sortCardById } from "@/utils/cards/sorts";
import { DATAS_URL } from "@/utils/constants";
import { createResource, createSignal } from "solid-js";
import { createStore } from "solid-js/store";

const [cardsDic, setCardsDic] = createSignal<Record<number, Card>>({});
const [characters, setCharacters] = createSignal<string[]>([]);

async function fetchCards() {
  const res = await fetch(`${DATAS_URL}/cards.json`);
  const res2 = await fetch(`${DATAS_URL}/transformedCards.json`);
  if (!res.ok || !res2.ok) throw new Error(res.statusText);
  const data: Card[] = await res.json();
  const data2: Card[] = await res2.json();
  data.sort((a, b) => sortCardByEzaDate(b, a) || sortCardById(b, a));
  const chars = new Set<string>();
  const dic = data.reduce<Record<number, Card>>(
    (acc, card) => {
      chars.add(card.name);
      return { ...acc, [card.id]: card };
    },
    {},
  );
  const dic2 = data2.reduce<Record<number, Card>>(
    (acc, card) => {
      return { ...acc, [card.id]: card };
    },
    {},
  );
  setCharacters([...chars].sort());
  setCardsDic((d) => ({ ...dic, ...dic2 }));
  return data;
}

const [cards, { refetch: cardsRefetch }] = createResource<Card[]>(fetchCards);

const initialCardsFilter: CardsFilter = {
  name: "",
  characters: [],
  types: [],
  classes: [],
  rarities: ["UR", "LR"],
  collections: [],
  categories: {
    type: "complete",
    ids: [],
  },
  links: [],
  years: [],
  max: true,
  eza: false,
  owned: false,
  missing: false,
  sort: {
    value: "date-eza",
    order: "desc",
  },
};

const emptyCardsFilter: CardsFilter = {
  name: "",
  characters: [],
  types: [],
  classes: [],
  rarities: [],
  collections: [],
  categories: {
    type: "complete",
    ids: [],
  },
  links: [],
  years: [],
  max: false,
  eza: false,
  owned: false,
  missing: false,
  sort: {
    value: "date-eza",
    order: "desc",
  },
};

const [cardsFilter, setCardsFilter] = createStore<CardsFilter>(
  initialCardsFilter,
);

export {
  cards,
  cardsDic,
  cardsFilter,
  cardsRefetch,
  characters,
  emptyCardsFilter,
  initialCardsFilter,
  setCardsFilter,
};
