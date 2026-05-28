import getTodos from "../utils/getTodos";

export default async function getTodosLoader({ request }) {
  const url = new URL(request.url);
  const searchParams = url.searchParams;
  const page = searchParams.get("page");

  return getTodos(10, page);
}
