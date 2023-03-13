import {
  createVirtualizer,
  createWindowVirtualizer,
} from "@tanstack/solid-virtual";
import { createMemo, For, JSX, onMount, Show } from "solid-js";

type Data = Record<string | number, unknown>;

type Props<T extends Data> = {
  datas: T[];
  columnsCount: number;
  height: string;
  gap: number;
  children: (item: T) => JSX.Element;
};

const VirtualGrid = <T extends Data>(props: Props<T>): JSX.Element => {
  let divRef: HTMLDivElement | undefined = undefined;

  const matrix = createMemo<T[][]>(() => {
    const datasMatrix: T[][] = [];
    for (let i = 0; i < props.datas.length; i++) {
      if (i % props.columnsCount === 0) datasMatrix.push([props.datas[i]]);
      else datasMatrix[datasMatrix.length - 1].push(props.datas[i]);
    }
    return datasMatrix;
  });

  const colsArray = createMemo<number[]>(() =>
    new Array(props.columnsCount).fill(0)
  );

  // const rowVirtualizer = createVirtualizer({
  //   get count() {
  //     return Math.ceil(props.datas.length / props.columnsCount);
  //   },
  //   getScrollElement: () => divRef,
  //   estimateSize: () => 128,
  // });

  const rowVirtualizer = createWindowVirtualizer({
    get count() {
      return Math.ceil(props.datas.length / props.columnsCount);
    },
    estimateSize: () =>
      divRef ? divRef.clientWidth / props.columnsCount : 128,
    overscan: 2,
  });

  return (
    <div
      ref={divRef}
      class="w-full overflow-hidden px-2"
      // class="w-full overflow-y-auto overflow-x-hidden px-2"
      // style={{ height: props.height }}
    >
      <div
        class="relative w-full"
        style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
      >
        <For each={rowVirtualizer.getVirtualItems()}>
          {(row) => (
            <div
              ref={(el) => onMount(() => rowVirtualizer.measureElement(el))}
              data-index={row.index}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${row.start}px)`,
                padding: `${props.gap / 2}px`,
              }}
            >
              <div class="flex" style={{ gap: `${props.gap}px` }}>
                <For each={colsArray()}>
                  {(col, i) => (
                    <Show
                      when={matrix()[row.index]?.[i()] !== undefined}
                      fallback={<div class="aspect-square w-full"></div>}
                    >
                      {props.children(matrix()[row.index][i()])}
                    </Show>
                  )}
                </For>
              </div>
            </div>
          )}
        </For>
      </div>
    </div>
  );
};

export default VirtualGrid;
