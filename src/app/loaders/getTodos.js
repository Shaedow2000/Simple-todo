import getTodos from "../utils/getTodos";

export default async function getTodosLoader({ request, params }) {
  const url = new URL(request.url);
  const searchParams = url.searchParams;
  const page = searchParams.get("page");

  const completetion = params.completition;

  return getTodos(10, page, completetion);
}
