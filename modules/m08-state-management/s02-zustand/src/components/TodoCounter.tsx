// # "N todos left"

"use client";
import { useTodoStore } from "@/stores/todoStore";
export default function TodoCounter() {
  // A number is fine to compute in a selector: React compares it by value
  const remaining = useTodoStore(
    (state) => state.todos.filter((todo) => !todo.completed).length,
  );
  return (
    <p>
      {remaining} {remaining === 1 ? "todo" : "todos"} left
    </p>
  );
}
