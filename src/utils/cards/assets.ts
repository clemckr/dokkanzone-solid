import { Card } from "@/types/entitities/Card";
import { ASSETS_URL } from "../constants";

function getCardThumbnail(card: Card): string {
  return `${ASSETS_URL}/character/thumb/card_${card.resourceId}_thumb.png`;
}

function getTypeIcon(card: Card): string {
  return `${ASSETS_URL}/local/elements/element_icon_${
    (card.awakened && card.unawakenedCards.length === 0)
      ? card.type
      : `${card.type}_${card.class}`
  }.png`;
}

function getTypeBackground(card: Card): string {
  return `${ASSETS_URL}/local/elements/element_thumbnail_${card.type}_${card.rarity}.png`;
}

function getRarityIcon(card: Card): string {
  return `${ASSETS_URL}/local/rarities/rarity_${card.rarity}.png`;
}

function getCollectionIcon(card: Card): string | undefined {
  return card.collection === "DFE" || card.collection === "LEG"
    ? `${ASSETS_URL}/local/collections/${card.collection}.png`
    : undefined;
}

function getEzaIcon(card: Card): string | undefined {
  return card.eza ? `${ASSETS_URL}/local/collections/EZA.png` : undefined;
}

export function getCardThumbnailAssets(card: Card) {
  return {
    thumb: getCardThumbnail(card),
    type: getTypeIcon(card),
    background: getTypeBackground(card),
    rarity: getRarityIcon(card),
    collection: getCollectionIcon(card),
    eza: getEzaIcon(card),
  };
}
