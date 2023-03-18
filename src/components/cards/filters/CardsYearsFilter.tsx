import FilterChip from "@/components/shared/FilterChip";
import { cardsFilter, setCardsFilter } from "@/store/cards.store";
import { CardRarity } from "@/types/entitities/enums/CardRarity";
import { Component, For } from "solid-js";

const anniversaryTime = new Date("2016-07-07 00:00:00").getTime();
const dateTime = new Date().getTime() + 1;
const diffDate = new Date(dateTime - anniversaryTime);
const diffInYears = diffDate.getUTCFullYear() - 1970;
const totalYears = Math.max(0, Math.floor(diffInYears) + 1) + 1;

const CardsYearsFilter: Component = () => {
  const handleYearChange = (year: number) => {
    setCardsFilter("years", (years) =>
      years.includes(year) ? years.filter((y) => y !== year) : [...years, year]
    );
  };

  return (
    <div class="flex flex-wrap gap-2">
      <For each={new Array(totalYears).fill(0)}>
        {(_, i) => (
          <FilterChip
            name={`year-${i()}`}
            label={`${i()}`}
            isChecked={cardsFilter.years.includes(i())}
            onChange={() => handleYearChange(i())}
          />
        )}
      </For>
    </div>
  );
};

export default CardsYearsFilter;
