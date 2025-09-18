import { useState, useEffect } from "react";
import io from "socket.io-client";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";

const socket = io("http://localhost:5000");

export default function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    socket.on("loadTodos", (data) => setTodos(data));
    return () => socket.off("loadTodos");
  }, []);

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text };
    socket.emit("addTodo", newTodo);
  };

  const deleteTodo = (id) => {
    socket.emit("deleteTodo", id);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-5">
      <h1 className="text-2xl font-bold mb-4">Todo-Do-List</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onDelete={deleteTodo} />
    </div>
  );
}
