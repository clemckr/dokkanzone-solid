import { A } from "@solidjs/router";
import { Component } from "solid-js";

const Header: Component = () => {
  return (
    <header class="z-50 h-16 w-full">
      <div class="mx-auto flex h-full w-full max-w-screen-2xl items-center justify-between px-4">
        <nav>
          <A href="/" class="text-title-small">
            Cartes
          </A>
        </nav>
      </div>
    </header>
  );
};

export default Header;
