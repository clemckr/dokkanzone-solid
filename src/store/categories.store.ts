import { Category } from "@/types/entitities/Category";
import { DATAS_URL } from "@/utils/constants";
import { createResource, createSignal } from "solid-js";

const [categoriesDic, setCategoriesDic] = createSignal<
  Record<number, Category>
>({});

async function fetchCategories() {
  const res = await fetch(`${DATAS_URL}/categories.json`);
  if (!res.ok) throw new Error(res.statusText);
  const data: Category[] = await res.json();
  const dic = data.reduce<Record<number, Category>>(
    (acc, card) => ({ ...acc, [card.id]: card }),
    {},
  );
  setCategoriesDic(dic);
  return data;
}
const [categories, { refetch: categoriesRefetch }] = createResource<Category[]>(
  fetchCategories,
);

export { categories, categoriesDic, categoriesRefetch };
