import { component$, useStyles$ } from "@builder.io/qwik";
import styles from "./header.css?inline";
import { Link, useLocation } from "@builder.io/qwik-city";
import Image from "./mario_block.jpeg?w=40&h=50&jsx";

export default component$(() => {
  const loc = useLocation();
  const links = [
    { url: "/", title: "Home" },
    { url: "/about/", title: "About" },
    { url: "/contact/", title: "Contact" },
  ];
  useStyles$(styles);
  console.log(loc.url);
  return (
    <header>
      <nav>
        <Image />
        <h1>Mario Life</h1>
        <ul>
          {links.map((link) => (
            <li key={link.title}>
              <Link
                href={link.url}
                class={loc.url.pathname === link.url ? "current" : ""}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
});
