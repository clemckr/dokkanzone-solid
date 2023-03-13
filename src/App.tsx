import { Route, Routes } from "@solidjs/router";
import { Component, lazy, Show } from "solid-js";
import CardAwakenings from "./components/cards/CardAwakenings";
import CardInfos from "./components/cards/CardInfos";
import CardSpecs from "./components/cards/CardSpecs";
import CardTransformations from "./components/cards/CardTransformations";
import { CardProvider } from "./pages/CardProvider";
import { cards } from "./store/cards.store";
import { categories } from "./store/categories.store";
import { links } from "./store/links.store";

const HomePage = lazy(() => import("./pages/HomePage"));
const CardPage = lazy(() => import("./pages/CardPage"));

const App: Component = () => {
  return (
    <>
      <Show
        when={!cards.loading && !categories.loading && !links.loading}
        fallback={<p>Loading...</p>}
      >
        <Show
          when={!cards.error && !categories.error && !links.error}
          fallback={<p>Error</p>}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <CardProvider>
              <Route path="/cards/:id" element={<CardPage />}>
                <Route path="/" component={CardSpecs} />
                <Route path="/infos" component={CardInfos} />
                <Route
                  path="/transformations"
                  component={CardTransformations}
                />
                <Route path="/awakenings" component={CardAwakenings} />
              </Route>
            </CardProvider>
          </Routes>
        </Show>
      </Show>
    </>
  );
};

export default App;
