export default async function getTodos(limit, page, completition) {
  let response;
  if (completition !== "all") {
    response = await fetch(
      `https://jsonplaceholder.typicode.com/todos?_limit=${page ? limit * page : limit}&completed=${completition === "completed"}`,
    );
  } else {
    response = await fetch(
      `https://jsonplaceholder.typicode.com/todos?_limit=${page ? limit * page : limit}`,
    );
  }

  const todos = await response.json();

  return { todos };
}
