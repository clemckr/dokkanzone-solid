import FilterChip from "@/components/shared/FilterChip";
import { cardsFilter, setCardsFilter } from "@/store/cards.store";
import { CardCollection } from "@/types/entitities/enums/CardCollection";
import { Component } from "solid-js";
import { produce } from "solid-js/store";

const CardsCollectionsFilter: Component = () => {
  const handleCollectionChange = (collection: CardCollection) => {
    setCardsFilter("collections", (collections) =>
      collections.includes(collection)
        ? collections.filter((c) => c !== collection)
        : [...collections, collection]
    );
  };

  return (
    <div class="flex gap-x-2">
      <FilterChip
        name="dfe"
        label="DFE"
        isChecked={cardsFilter.collections.includes("DFE")}
        onChange={() => handleCollectionChange("DFE")}
      />
      <FilterChip
        name="car"
        label="CAR"
        isChecked={cardsFilter.collections.includes("CAR")}
        onChange={() => handleCollectionChange("CAR")}
      />
      <FilterChip
        name="leg"
        label="LEG"
        isChecked={cardsFilter.collections.includes("LEG")}
        onChange={() => handleCollectionChange("LEG")}
      />
      <FilterChip
        name="other"
        label="OTHER"
        isChecked={cardsFilter.collections.includes("OTHER")}
        onChange={() => handleCollectionChange("OTHER")}
      />
      <FilterChip
        name="wt"
        label="TB"
        isChecked={cardsFilter.collections.includes("WT")}
        onChange={() => handleCollectionChange("WT")}
      />
      <FilterChip
        name="f2p"
        label="F2P"
        isChecked={cardsFilter.collections.includes("F2P")}
        onChange={() => handleCollectionChange("F2P")}
      />
    </div>
  );
};

export default CardsCollectionsFilter;
