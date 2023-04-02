import { CardsFilter, CardsFilterCategories } from "@/types/CardsFilter";
import { Card } from "@/types/entitities/Card";
import { CardClass } from "@/types/entitities/enums/CardClass";
import { CardCollection } from "@/types/entitities/enums/CardCollection";
import { CardRarity } from "@/types/entitities/enums/CardRarity";
import { CardType } from "@/types/entitities/enums/CardType";
import { box } from "../box";

type FilterCardFunction<T> = (card: Card, filter: T) => boolean;

export const filterCardByName: FilterCardFunction<string> = (card, name) =>
  card.name === "" || card.name.toLowerCase().includes(name.toLowerCase());

export const filterCardByTypes: FilterCardFunction<CardType[]> = (
  card,
  types,
) => !types.length || types.includes(card.type);

export const filterCardByCharacters: FilterCardFunction<string[]> = (
  card,
  characters,
) => !characters.length || characters.includes(card.name);

export const filterCardByClasses: FilterCardFunction<CardClass[]> = (
  card,
  classes,
) =>
  !classes.length ||
  classes.includes(card.class);

export const filterCardByRarities: FilterCardFunction<CardRarity[]> = (
  card,
  rarities,
) =>
  !rarities.length ||
  rarities.includes(card.rarity);

export const filterCardByCollections: FilterCardFunction<CardCollection[]> = (
  card,
  collections,
) =>
  !collections.length ||
  collections.includes(card.collection);

export const filterCardByCategories: FilterCardFunction<CardsFilterCategories> =
  (
    card,
    categories,
  ) =>
    categories.type === "complete"
      ? categories.ids.every((id) => card.categories.includes(id))
      : categories.ids.some((id) => card.categories.includes(id));

export const filterCardByYears: FilterCardFunction<number[]> = (card, years) =>
  !years.length ||
  years.includes(card.year);

export const filterCardByMax: FilterCardFunction<boolean> = (card, max) =>
  !max || card.awakenedCards.length === 0;

export const filterCardByEza: FilterCardFunction<boolean> = (card, eza) =>
  !eza || card.eza !== null;

export const filterCardByOwned: FilterCardFunction<boolean> = (card, owned) =>
  !owned || box.includes(card.id);

export const filterCardByMissing: FilterCardFunction<boolean> = (
  card,
  missing,
) => !missing || !box.includes(card.id);

export const filterCard = (card: Card, filter: CardsFilter) => (
  filterCardByName(card, filter.name) &&
  filterCardByCharacters(card, filter.characters) &&
  filterCardByTypes(card, filter.types) &&
  filterCardByClasses(card, filter.classes) &&
  filterCardByRarities(card, filter.rarities) &&
  filterCardByCollections(card, filter.collections) &&
  filterCardByCategories(card, filter.categories) &&
  filterCardByYears(card, filter.years) &&
  filterCardByMax(card, filter.max) &&
  filterCardByEza(card, filter.eza) &&
  (filter.owned === filter.missing ||
    (filterCardByOwned(card, filter.owned) &&
      filterCardByMissing(card, filter.missing)))
);
