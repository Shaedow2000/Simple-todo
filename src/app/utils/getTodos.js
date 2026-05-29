export default async function getTodos(limit, page, completition) {
  const reponse = await fetch(
    `https://jsonplaceholder.typicode.com/todos?_limit=${page ? limit * page : limit}&completed=${completition === "completed"}`,
  );

  const todos = await reponse.json();

  return { todos };
}
