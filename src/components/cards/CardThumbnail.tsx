import { Component, createEffect, createMemo, Show } from "solid-js";
import { cardsDic } from "@/store/cards.store";
import { getCardThumbnailAssets } from "@/utils/cards/assets";
import { A } from "@solidjs/router";

type Props = {
  id: number;
  withInfos?: boolean;
};

const CardThumbnail: Component<Props> = (props) => {
  const card = createMemo(() => cardsDic()[props.id]);
  const assets = createMemo(() => getCardThumbnailAssets(card()));

  return (
    <A href={`/cards/${card().id}`} class="relative block aspect-square w-full">
      <img
        src={assets().background}
        alt={`${card().id} thumbnail background`}
        class="absolute top-0 left-0 w-full"
      />
      <img
        src={assets().thumb}
        alt={`${card().id} thumbnail image`}
        class="absolute top-[-17%] left-[-12.5%] w-[125%] max-w-[125%]"
      />
      <img
        src={assets().type}
        alt={`${card().id} thumbnail type`}
        class="absolute top-[-16%] right-[-13%] w-[40%]"
      />
      <img
        src={assets().rarity}
        alt={`${card().id} thumbnail rarity`}
        class="absolute bottom-[-6.5%] left-[-20%] z-10 w-[60%]"
      />
      <Show
        when={props.withInfos === true && assets().collection !== undefined}
      >
        <img
          src={assets().collection}
          alt={`${card().id} thumbnail collection`}
          class="absolute top-[-7%] left-[-7%] w-[25%]"
        />
      </Show>
      <Show when={props.withInfos === true && assets().eza !== undefined}>
        <img
          src={assets().eza}
          alt={`${card().id} thumbnail image`}
          class="absolute bottom-[-18%] right-[-22%] z-10 w-[60%]"
        />
      </Show>
    </A>
  );
};

export default CardThumbnail;
