import FilterChip from "@/components/shared/FilterChip";
import { cardsFilter, setCardsFilter } from "@/store/cards.store";
import { CardType } from "@/types/entitities/enums/CardType";
import { Component } from "solid-js";
import { produce } from "solid-js/store";

const CardsTypesFilter: Component = () => {
  const handleTypeChange = (type: CardType) => {
    setCardsFilter("types", (types) =>
      types.includes(type) ? types.filter((t) => t !== type) : [...types, type]
    );
  };

  return (
    <div class="flex gap-x-2">
      <FilterChip
        name="agl"
        label="AGI"
        isChecked={cardsFilter.types.includes("AGL")}
        onChange={() => handleTypeChange("AGL")}
      />
      <FilterChip
        name="teq"
        label="TEC"
        isChecked={cardsFilter.types.includes("TEQ")}
        onChange={() => handleTypeChange("TEQ")}
      />
      <FilterChip
        name="int"
        label="INT"
        isChecked={cardsFilter.types.includes("INT")}
        onChange={() => handleTypeChange("INT")}
      />
      <FilterChip
        name="str"
        label="PUI"
        isChecked={cardsFilter.types.includes("STR")}
        onChange={() => handleTypeChange("STR")}
      />
      <FilterChip
        name="phy"
        label="END"
        isChecked={cardsFilter.types.includes("PHY")}
        onChange={() => handleTypeChange("PHY")}
      />
    </div>
  );
};

export default CardsTypesFilter;
