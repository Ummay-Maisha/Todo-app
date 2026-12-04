const API_URL = "https://dummyjson.com/todos?limit=10";

export async function fetchTodos() {
  const response = await fetch(API_URL);
  
  if (!response.ok) {
    throw new Error("Server replied with status " + response.status);
  }
  const data = await response.json(); 

  const list = [];
  for (const item of data.todos) {
    list.push({ id: item.id, title: item.todo, completed: item.completed });
  }
  return list;
}