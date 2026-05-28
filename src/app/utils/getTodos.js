export default async function getTodos(limit, page) {
  const reponse = await fetch(
    `https://jsonplaceholder.typicode.com/todos?_limit=${page ? limit * page : limit}`,
  );

  const todos = await reponse.json();

  return { todos };
}
