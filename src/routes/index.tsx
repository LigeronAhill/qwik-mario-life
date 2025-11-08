import { component$, useSignal, useStore } from "@builder.io/qwik";
import { DocumentHead, Link, routeLoader$ } from "@builder.io/qwik-city";

interface BlogData {
  id: string;
  title: string;
  content: string;
}

export const useBlogs = routeLoader$(async () => {
  const response = await fetch("http://localhost:3000/blogs", {
    headers: { Accept: "application/json" },
  });
  const blogs = await response.json();
  return blogs as BlogData[];
});

export default component$(() => {
  const blogsSignal = useBlogs();

  const name = useSignal("mario");

  const person = useStore({ name: "peach", age: 30 });

  return (
    <>
      <h1>Okie Dokie 👋</h1>
      <p>Hello, {name.value}</p>
      <p>
        Hello, {person.name}, you are {person.age} years young
      </p>

      <button onClick$={() => (name.value = "luigi")}>click me</button>
      <button onClick$={() => (person.name = "bowser")}>click me again</button>

      <div class={"blogs"}>
        {blogsSignal.value.map((blog) => (
          <div key={blog.id}>
            <h3>{blog.title}</h3>
            <p>{blog.content.slice(0, 50)}...</p>
            <Link href={`/blog/${blog.id}`}>Read More</Link>
          </div>
        ))}
      </div>
    </>
  );
});

export const head: DocumentHead = {
  title: "Super Mario Life",
  meta: [
    {
      name: "description",
      content: "A blog site about super Mario Life.",
    },
  ],
};
