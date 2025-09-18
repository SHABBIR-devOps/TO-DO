export default function TodoList({ todos, onDelete }) {
  return (
    <ul className="w-72">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex justify-between items-center bg-white shadow mb-2 px-3 py-2 rounded"
        >
          <span>{todo.text}</span>
          <button
            onClick={() => onDelete(todo.id)}
            className="text-red-500 hover:text-red-700"
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}
