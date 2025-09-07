export function Todo({ todos }) {
  return (
    <ul className="todo-list">
      {todos.map((todo, index) => (
        <li key={index} className="todo-item">
          <div>
            <h2 className={todo.completed ? "completed" : ""}>{todo.title}</h2>
            <p>{todo.description}</p>
          </div>
          <button>
            {todo.completed ? "Completed" : "Mark as Completed"}
          </button>
        </li>
      ))}
    </ul>
  );
}
