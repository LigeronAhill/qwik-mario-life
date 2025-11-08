import { $, component$, useSignal, useStylesScoped$ } from "@builder.io/qwik";
import styles from "./about.css?inline";
import Modal from "~/components/modal/modal";

export default component$(() => {
  useStylesScoped$(styles);
  const modalVisible = useSignal(false);
  const closeModal = $(() => {
    modalVisible.value = false;
  });
  return (
    <article>
      <h2>About</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cum excepturi
        minus molestiae sequi. Aspernatur deserunt velit vero. Architecto culpa
        dolores inventore natus neque odio possimus, praesentium quia sit
        tenetur voluptates!
      </p>
      <p>
        Aperiam commodi eos et eveniet harum pariatur? A aliquid animi
        asperiores consequatur eaque eos illo illum ipsam laborum laudantium
        necessitatibus nobis, porro possimus quae quas quibusdam ratione saepe
        veritatis voluptatum.
      </p>
      <p>
        Possimus, quisquam, reiciendis! Animi asperiores assumenda debitis
        eaque, eum fugit illum in ipsa labore minus necessitatibus nihil non
        obcaecati praesentium quo reiciendis repellat, sapiente sit suscipit
        totam! Eligendi facilis, veniam!
      </p>
      <button onClick$={() => (modalVisible.value = true)}>Open Modal</button>
      {modalVisible.value && (
        <Modal size="sm" close={closeModal}>
          <div q:slot={"content"}>
            <h2>Hello world</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Earum
              eos magni saepe veritatis. Accusamus ad autem eligendi explicabo
              laboriosam magnam nisi odio, quis quo quos reprehenderit saepe
              tempora, ullam ut?Accusantium ad, architecto at autem consectetur
              consequatur dicta dolorem dolorum eum, facilis hic id incidunt
              minima molestiae nobis non odio odit officiis optio provident quia
              quibusdam recusandae repellat similique vitae?Ab atque beatae
              deserunt dicta dolor dolorem eos esse, ex expedita explicabo
              fugit, incidunt inventore labore nemo officiis placeat quas qui
              quis ratione reprehenderit sapiente sed voluptatum? Est, sint
              vero!
            </p>
          </div>
          <div q:slot={"footer"}>
            <button>Sign up now!</button>
          </div>
        </Modal>
      )}
    </article>
  );
});
