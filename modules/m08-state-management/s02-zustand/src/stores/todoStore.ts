// # the store, the Todo and Filter types, visibleTodos()

import { create } from "zustand";
export type Filter = "all" | "active" | "completed";
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}
interface TodoState {
  todos: Todo[];
  filter: Filter;
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  setFilter: (filter: Filter) => void;
}
// One store, shared by every component that imports the hook - no provider needed
export const useTodoStore = create<TodoState>((set) => ({
  todos: [],
  filter: "all",
  addTodo: (text) =>
    set((state) => ({
      todos: [
        ...state.todos,
        { id: crypto.randomUUID(), text, completed: false },
      ],
    })),
  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    })),
  deleteTodo: (id) =>
    set((state) => ({ todos: state.todos.filter((todo) => todo.id !== id) })),
  setFilter: (filter) => set({ filter }),
}));
// Derived data: computed from todos and filter, never stored in the store
export function visibleTodos(todos: Todo[], filter: Filter) {
  if (filter === "active") return todos.filter((todo) => !todo.completed);
  if (filter === "completed") return todos.filter((todo) => todo.completed);
  return todos;
}
