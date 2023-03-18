import { Component } from "solid-js";
import CardsCategoriesFilter from "./filters/CardsCategoriesFilter";
import CardsCharactersFilter from "./filters/CardsCharactersFilter";
import CardsClassesFilter from "./filters/CardsClassFilter";
import CardsCollectionsFilter from "./filters/CardsCollectionsFilter";
import CardsOthersFilter from "./filters/CardsOthersFilter";
import CardsRaritiesFilter from "./filters/CardsRaritiesFilter";
import CardsTypesFilter from "./filters/CardsTypesFilter";
import CardsYearsFilter from "./filters/CardsYearsFilter";

const CardsFiltersDesktop: Component = () => {
  return (
    <div class="flex flex-col gap-y-8">
      {/* Characters */}
      <div class="flex flex-col gap-y-3">
        <h3 class="text-title-medium">Personnages</h3>
        <CardsCharactersFilter isLimitedHeight />
      </div>
      {/* Types */}
      <div class="flex flex-col gap-y-3">
        <h3 class="text-title-medium">Types</h3>
        <div class="flex flex-col gap-y-4">
          <CardsTypesFilter />
          <CardsClassesFilter />
        </div>
      </div>
      {/* Rarities */}
      <div class="flex flex-col gap-y-3">
        <h3 class="text-title-medium">Raretés</h3>
        <div class="flex flex-col gap-y-4">
          <CardsRaritiesFilter />
          <CardsCollectionsFilter />
        </div>
      </div>
      {/* Others */}
      <div class="flex flex-col gap-y-3">
        <h3 class="text-title-medium">Autres</h3>
        <CardsOthersFilter />
      </div>
      {/* Categories */}
      <div class="flex flex-col gap-y-3">
        <h3 class="text-title-medium">Catégories</h3>
        <CardsCategoriesFilter isLimitedHeight />
      </div>
      {/* Years */}
      <div class="flex flex-col gap-y-3">
        <h3 class="text-title-medium">Années</h3>
        <CardsYearsFilter />
      </div>
    </div>
  );
};

export default CardsFiltersDesktop;
