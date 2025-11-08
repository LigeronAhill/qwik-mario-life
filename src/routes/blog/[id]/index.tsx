import { component$ } from "@builder.io/qwik";
import { routeLoader$ } from "@builder.io/qwik-city";

interface BlogData {
  id: string;
  title: string;
  content: string;
}
export const useBlogs = routeLoader$(async ({ params, redirect }) => {
  const { id } = params;
  const response = await fetch(`http://localhost:3000/blogs/${id}`, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    console.error("not found");
    throw redirect(302, "/");
  }
  const blogs = await response.json();
  return blogs as BlogData[];
});

export default component$(() => {
  const blogSignal = useBlogs();
  return (
    <div class={"blog"}>
      <h3>{blogSignal.value.title}</h3>
      <p>{blogSignal.value.content}...</p>
    </div>
  );
});
