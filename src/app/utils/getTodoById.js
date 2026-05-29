export default async function getTodoById(id) {
  let response = await fetch(
    `https://jsonplaceholder.typicode.com/todos/${id}`,
  );

  const todo = await response.json();

  return { todo };
}
