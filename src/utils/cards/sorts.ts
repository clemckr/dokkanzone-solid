import { Card } from "@/types/entitities/Card";
import { CardRarity } from "@/types/entitities/enums/CardRarity";

const raritiesOrder: CardRarity[] = ["N", "R", "SR", "SSR", "UR", "LR"];

type SortCardFunction = (a: Card, b: Card) => number;

export const sortCardById: SortCardFunction = (a, b) => a.id - b.id;

export const sortCardByDate: SortCardFunction = (a, b) =>
  new Date(a.date).getTime() - new Date(b.date).getTime();

export const sortCardByEzaDate: SortCardFunction = (a, b) =>
  (a.eza ? new Date(a.eza.date).getTime() : new Date(a.date).getTime()) -
  (b.eza ? new Date(b.eza.date).getTime() : new Date(b.date).getTime());

export const sortCardByRarity: SortCardFunction = (a, b) =>
  raritiesOrder.indexOf(a.rarity) - raritiesOrder.indexOf(b.rarity);
