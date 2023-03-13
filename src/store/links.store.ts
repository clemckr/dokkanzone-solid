import { Link } from "@/types/entitities/Link";
import { DATAS_URL } from "@/utils/constants";
import { createResource, createSignal } from "solid-js";

const [linksDic, setLinksDic] = createSignal<
  Record<number, Link>
>({});

async function fetchLinks() {
  const res = await fetch(`${DATAS_URL}/links.json`);
  if (!res.ok) throw new Error(res.statusText);
  const data: Link[] = await res.json();
  const dic = data.reduce<Record<number, Link>>(
    (acc, card) => ({ ...acc, [card.id]: card }),
    {},
  );
  setLinksDic(dic);
  return data;
}
const [links, { refetch: linksRefetch }] = createResource<Link[]>(
  fetchLinks,
);

export { links, linksDic, linksRefetch };
