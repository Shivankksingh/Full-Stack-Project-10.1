export default function TodoList({ todos, toggleTodo, deleteTodo }) {
  if (todos.length === 0) return <p>No todos yet! Add one above.</p>;

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {todos.map((todo) => (
        <li
          key={todo._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            margin: "8px 0",
            padding: "8px",
            background: "#f4f4f4",
            borderRadius: "6px",
          }}
        >
          <span
            onClick={() => toggleTodo(todo._id, todo.completed)}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              cursor: "pointer",
            }}
          >
            {todo.text}
          </span>
          <button
            onClick={() => deleteTodo(todo._id)}
            style={{
              background: "red",
              color: "white",
              border: "none",
              borderRadius: "4px",
              padding: "4px 8px",
              cursor: "pointer",
            }}
          >
            ✖
          </button>
        </li>
      ))}
    </ul>
  );
}
