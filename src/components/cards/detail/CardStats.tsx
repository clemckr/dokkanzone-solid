import { Card, Stat } from "@/types/entitities/Card";
import { Component, createMemo, createSignal, Show } from "solid-js";

type SelectablePotentialValue = 55 | 69 | 79 | 90;
type FormattedStat = { [K in keyof Stat]: string };

type Props = {
  stats: Stat;
  potentialStats: Stat[];
};

const formatStat = (stat: number): string => stat.toLocaleString("fr");
const formatStats = (stats: Stat): FormattedStat => ({
  hp: formatStat(stats.hp),
  atk: formatStat(stats.atk),
  def: formatStat(stats.def),
});

const CardStats: Component<Props> = (props) => {
  const [selectedPotential, setSelectedPotential] =
    createSignal<SelectablePotentialValue>(55);

  const values = createMemo<FormattedStat>(() => formatStats(props.stats));

  const fullValues = createMemo<FormattedStat | null>(() =>
    props.potentialStats.length > 0
      ? formatStats(props.potentialStats[props.potentialStats.length - 1])
      : null
  );

  const selectedPotentialValues = createMemo<FormattedStat | null>(() => {
    if (props.potentialStats.length === 0) return null;

    let index = 0;
    switch (selectedPotential()) {
      case 69:
        index = 1;
        break;
      case 79:
        index = 2;
        break;
      case 90:
        index = 3;
        break;
      default:
        index = 0;
        break;
    }

    return formatStats(props.potentialStats[index]);
  });

  return (
    <section class="flex flex-col gap-y-2">
      {/* Title + Potentials */}
      <div class="flex items-baseline gap-x-4">
        <h2 class="text-title-medium">Stats</h2>
        <Show when={props.potentialStats.length !== 0}>
          <div class="text-label-small">
            <button
              class={
                selectedPotential() === 55
                  ? "text-light-primary dark:text-dark-primary"
                  : "text-light-on-surface dark:text-dark-on-surface"
              }
              onClick={() => setSelectedPotential(55)}
            >
              55%
            </button>
            <span> - </span>
            <button
              class={
                selectedPotential() === 69
                  ? "text-light-primary dark:text-dark-primary"
                  : "text-light-on-surface dark:text-dark-on-surface"
              }
              onClick={() => setSelectedPotential(69)}
            >
              69%
            </button>
            <span> - </span>
            <button
              class={
                selectedPotential() === 79
                  ? "text-light-primary dark:text-dark-primary"
                  : "text-light-on-surface dark:text-dark-on-surface"
              }
              onClick={() => setSelectedPotential(79)}
            >
              79%
            </button>
            <span> - </span>
            <button
              class={
                selectedPotential() === 90
                  ? "text-light-primary dark:text-dark-primary"
                  : "text-light-on-surface dark:text-dark-on-surface"
              }
              onClick={() => setSelectedPotential(90)}
            >
              90%
            </button>
          </div>
        </Show>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[16rem] md:w-96 lg:w-[30rem]">
          <thead>
            <tr class="h-8 border-b border-light-outline-variant text-center dark:border-dark-outline-variant">
              <th class="w-12 text-label-large text-light-on-surface dark:text-dark-on-surface"></th>
              <th class="w-12 text-label-large text-light-on-surface dark:text-dark-on-surface">
                Max
              </th>
              <Show when={props.potentialStats.length > 0}>
                <th class="w-12 text-label-large text-light-on-surface dark:text-dark-on-surface">
                  {`${selectedPotential()}%`}
                </th>
                <th class="w-12 text-label-large text-light-on-surface dark:text-dark-on-surface">
                  100%
                </th>
              </Show>
            </tr>
          </thead>
          <tbody>
            <tr class="h-8 border-b border-light-outline-variant text-center dark:border-dark-outline-variant">
              <td class="text-label-large text-light-primary dark:text-dark-primary">
                PV
              </td>
              <td class="text-body-medium">{values().hp}</td>
              <Show when={props.potentialStats.length > 0}>
                <td class="text-body-medium">
                  {selectedPotentialValues()?.hp}
                </td>
                <td class="text-body-medium">{fullValues()?.hp}</td>
              </Show>
            </tr>
            <tr class="h-8 border-b border-light-outline-variant text-center dark:border-dark-outline-variant">
              <td class="text-label-large text-light-primary dark:text-dark-primary">
                ATK
              </td>
              <td class="text-body-medium">{values().atk}</td>
              <Show when={props.potentialStats.length > 0}>
                <td class="text-body-medium">
                  {selectedPotentialValues()?.atk}
                </td>
                <td class="text-body-medium">{fullValues()?.atk}</td>
              </Show>
            </tr>
            <tr class="h-8 border-b border-light-outline-variant text-center dark:border-dark-outline-variant">
              <td class="text-label-large text-light-primary dark:text-dark-primary">
                DEF
              </td>
              <td class="text-body-medium">{values().def}</td>
              <Show when={props.potentialStats.length > 0}>
                <td class="text-body-medium">
                  {selectedPotentialValues()?.def}
                </td>
                <td class="text-body-medium">{fullValues()?.def}</td>
              </Show>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default CardStats;
