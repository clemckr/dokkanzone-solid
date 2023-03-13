import AssistChip from "@/components/shared/AssistChip";
import { Category } from "@/types/entitities/Category";
import { Component, For } from "solid-js";

type Props = {
  categories: Category[];
};

const CardCategories: Component<Props> = (props) => {
  return (
    <section class="flex flex-col gap-y-2">
      {/* Title */}
      <h2 class="text-title-medium">Catégories</h2>
      {/* List */}
      <ul class="flex flex-wrap gap-2">
        <For each={props.categories}>
          {(cat) => (
            <li>
              <AssistChip label={cat.name} />
            </li>
          )}
        </For>
      </ul>
    </section>
  );
};

export default CardCategories;
