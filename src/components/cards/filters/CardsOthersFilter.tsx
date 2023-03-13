import FilterChip from "@/components/shared/FilterChip";
import { cardsFilter, setCardsFilter } from "@/store/cards.store";
import { Component } from "solid-js";
import { produce } from "solid-js/store";

const CardsOthersFilter: Component = () => {
  const handleMaxChange = () => {
    setCardsFilter(produce((f) => (f.max = !f.max)));
  };

  const handleEzaChange = () => {
    setCardsFilter(produce((f) => (f.eza = !f.eza)));
  };

  const handleOwnedChange = () => {
    setCardsFilter(produce((f) => (f.owned = !f.owned)));
  };

  const handleMissingChange = () => {
    setCardsFilter(produce((f) => (f.missing = !f.missing)));
  };

  return (
    <div class="flex gap-x-2">
      <FilterChip
        name="max"
        label="MAX"
        isChecked={cardsFilter.max}
        onChange={handleMaxChange}
      />
      <FilterChip
        name="eza"
        label="EZA"
        isChecked={cardsFilter.eza}
        onChange={handleEzaChange}
      />
      <FilterChip
        name="owned"
        label="ACQUIS"
        isChecked={cardsFilter.owned}
        onChange={handleOwnedChange}
      />
      <FilterChip
        name="missing"
        label="MANQUANTS"
        isChecked={cardsFilter.missing}
        onChange={handleMissingChange}
      />
    </div>
  );
};

export default CardsOthersFilter;
