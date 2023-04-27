import { AwakeningType } from "./enums/AwakeningType";
import { CardClass } from "./enums/CardClass";
import { CardCollection } from "./enums/CardCollection";
import { CardRarity } from "./enums/CardRarity";
import { CardType } from "./enums/CardType";
import { SuperAttackCategory } from "./enums/SuperCategory";

export type Card = {
  id: number;
  resourceId: number;
  name: string;
  cost: number;
  collection: CardCollection;
  event: number | null;
  rarity: CardRarity;
  type: CardType;
  class: CardClass;
  stats: Stat;
  potentialStats: Stat[];
  leader: Skill;
  supers: SuperAttack[];
  passive: EffectsSkill;
  active: ConditionSkill | null;
  standby: ConditionSkill | null;
  finish: ConditionSkill | null;
  transformations: Transformation[];
  awakened: Awakened | null;
  eza: Eza | null;
  links: number[];
  categories: number[];
  awakenedCards: Awakening[];
  unawakenedCards: Awakening[];
  raisedByCards: number[];
  canRaiseCards: number[];
  partners: number[];
  year: number;
  date: string;
  sellingExchangePoint: number;
};

export type Stat = {
  hp: number;
  atk: number;
  def: number;
};

export type Skill = {
  id: number;
  name: string;
  description: string;
};

export type EffectsSkill = Skill & {
  effects: string[];
};

export type ConditionSkill = Skill & {
  condition: string;
};

export type SuperAttack = {
  id: number;
  name: string;
  description: string;
  ki: number;
  category: SuperAttackCategory;
  condition: string | null;
};

export type Transformation = {
  card: number;
  name: string;
  condition: string;
};

export type Eza = {
  stats: Stat;
  potentialStats: Stat[];
  leader: Skill;
  supers: SuperAttack[];
  passive: EffectsSkill;
  date: string;
};

export type Awakened = {
  id: number;
  cost: number;
  rarity: CardRarity;
  stats: Stat;
  potentialStats: Stat[];
};

export type Awakening = {
  card: number;
  type: AwakeningType;
};
