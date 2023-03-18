import { CardClass } from "./entitities/enums/CardClass";
import { CardCollection } from "./entitities/enums/CardCollection";
import { CardRarity } from "./entitities/enums/CardRarity";
import { CardType } from "./entitities/enums/CardType";

export type CardsFilter = {
  name: string;
  characters: string[];
  types: CardType[];
  classes: CardClass[];
  rarities: CardRarity[];
  collections: CardCollection[];
  categories: CardsFilterCategories;
  links: number[];
  years: number[];
  max: boolean;
  eza: boolean;
  owned: boolean;
  missing: boolean;
  sort: CardsFilterSort;
};

export type CardsFilterCategories = {
  type: "complete" | "partial";
  ids: number[];
};

export type CardsFilterSortValue = "date" | "date-eza";
export type CardsFilterSort = {
  value: CardsFilterSortValue;
  order: "asc" | "desc";
};
