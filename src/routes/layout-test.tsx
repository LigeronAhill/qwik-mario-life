import { component$, Slot } from "@builder.io/qwik";
import Header from "~/components/header/header";

export default component$(() => {
  return (
    <>
      <Header />
      <h1>Test layout for about page</h1>
      <main>
        <Slot />
      </main>
    </>
  );
});
