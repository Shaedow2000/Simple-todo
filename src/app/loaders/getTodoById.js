import getTodoById from "../utils/getTodoById";

export default async function getTodoByIdLoader({ params }) {
  return getTodoById(params.id);
}
