import { Card } from "@/types/entitities/Card";
import {
  Component,
  createEffect,
  createMemo,
  createSignal,
  onMount,
} from "solid-js";
import VirtualGrid from "../shared/VirtualGrid";
import CardThumbnail from "./CardThumbnail";

type Props = {
  cards: Card[];
};

const CardsList: Component<Props> = (props) => {
  let ref: HTMLDivElement | undefined = undefined;

  const [columnsCount, setColumnsCount] = createSignal(4);
  const [gap, setGap] = createSignal(20);

  const getColsCountAndGap = () => {
    if (ref !== undefined) {
      if (ref.clientWidth <= 640) {
        return {
          colsCount: Math.max(Math.floor(ref.clientWidth / 80) - 1, 2),
          gap: 24,
        };
      }
      if (ref.clientWidth <= 768) {
        return { colsCount: Math.floor(ref.clientWidth / 96) - 1, gap: 24 };
      }
      return { colsCount: Math.floor(ref.clientWidth / 112) - 1, gap: 32 };
    }

    return { colsCount: 4, gap: 24 };
  };

  onMount(() => {
    if (ref) {
      new ResizeObserver(() => {
        const { colsCount, gap } = getColsCountAndGap();
        setColumnsCount(colsCount);
        setGap(gap);
      }).observe(ref);
    }
  });

  return (
    <div ref={ref}>
      <VirtualGrid
        datas={props.cards}
        columnsCount={columnsCount()}
        height="100dvh"
        gap={gap()}
      >
        {(card) => <CardThumbnail id={card.id} withInfos />}
      </VirtualGrid>
    </div>
  );
};

export default CardsList;
