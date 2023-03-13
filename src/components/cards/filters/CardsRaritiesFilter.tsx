import FilterChip from "@/components/shared/FilterChip";
import { cardsFilter, setCardsFilter } from "@/store/cards.store";
import { CardRarity } from "@/types/entitities/enums/CardRarity";
import { Component } from "solid-js";
import { produce } from "solid-js/store";

const CardsRaritiesFilter: Component = () => {
  const handleRarityChange = (rarity: CardRarity) => {
    setCardsFilter("rarities", (rarities) =>
      rarities.includes(rarity)
        ? rarities.filter((r) => r !== rarity)
        : [...rarities, rarity]
    );
  };

  return (
    <div class="flex gap-x-2">
      <FilterChip
        name="n"
        label="N"
        isChecked={cardsFilter.rarities.includes("N")}
        onChange={() => handleRarityChange("N")}
      />
      <FilterChip
        name="r"
        label="R"
        isChecked={cardsFilter.rarities.includes("R")}
        onChange={() => handleRarityChange("R")}
      />
      <FilterChip
        name="sr"
        label="SR"
        isChecked={cardsFilter.rarities.includes("SR")}
        onChange={() => handleRarityChange("SR")}
      />
      <FilterChip
        name="ssr"
        label="SSR"
        isChecked={cardsFilter.rarities.includes("SSR")}
        onChange={() => handleRarityChange("SSR")}
      />
      <FilterChip
        name="ur"
        label="UR"
        isChecked={cardsFilter.rarities.includes("UR")}
        onChange={() => handleRarityChange("UR")}
      />
      <FilterChip
        name="lr"
        label="LR"
        isChecked={cardsFilter.rarities.includes("LR")}
        onChange={() => handleRarityChange("LR")}
      />
    </div>
  );
};

export default CardsRaritiesFilter;
