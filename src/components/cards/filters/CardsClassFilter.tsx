import FilterChip from "@/components/shared/FilterChip";
import { cardsFilter, setCardsFilter } from "@/store/cards.store";
import { CardClass } from "@/types/entitities/enums/CardClass";
import { Component, createEffect } from "solid-js";
import { produce } from "solid-js/store";

const CardsClassesFilter: Component = () => {
  const handleClassChange = (cls: CardClass) => {
    setCardsFilter("classes", (classes) =>
      classes.includes(cls)
        ? classes.filter((c) => c !== cls)
        : [...classes, cls]
    );
  };

  return (
    <div class="flex gap-x-2">
      <FilterChip
        name="super"
        label="SUPER"
        isChecked={cardsFilter.classes.includes("SUPER")}
        onChange={() => handleClassChange("SUPER")}
      />
      <FilterChip
        name="extreme"
        label="EXTREME"
        isChecked={cardsFilter.classes.includes("EXTREME")}
        onChange={() => handleClassChange("EXTREME")}
      />
    </div>
  );
};

export default CardsClassesFilter;
