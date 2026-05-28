export default async function getTodos(limit) {
  const reponse = await fetch(
    `https://jsonplaceholder.typicode.com/todos?_limit=${limit}`,
  );

  const todos = await reponse.json();

  return { status: reponse.status, data: todos };
}
