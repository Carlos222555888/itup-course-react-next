// # form with local state, calls addTodo

"use client";
import { useState } from "react";
import { useTodoStore } from "@/stores/todoStore";
import styles from "./Todo.module.css";
export default function AddTodo() {
  // Local state: only this form cares about what's being typed
  const [text, setText] = useState("");
  const addTodo = useTodoStore((state) => state.addTodo);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text.trim());
    setText("");
  };
  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs doing?"
        aria-label="New todo"
      />
      <button className={styles.button} type="submit">
        Add
      </button>
    </form>
  );
}
