import { useState, useEffect } from "react";

export function CreateTodo() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);

  // fetch todos
  useEffect(() => {
    fetch("http://localhost:3000/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data.todos))
      .catch((err) => console.error("Error fetching todos:", err));
  }, []);

  const handleAddTodo = () => {
    fetch("http://localhost:3000/todos", {
      method: "POST",
      body: JSON.stringify({
        title: title,
        description: description,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then(async (res) => {
        const newTodo = await res.json();
        setTodos((prev) => [...prev, newTodo]); // ✅ add actual todo object
        setTitle("");
        setDescription("");
      })
      .catch((err) => {
        console.error("Error:", err);
      });
  };

  return (
    <div>
      <input
        type="text"
        placeholder="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={handleAddTodo}>Add a todo</button>

      <h3>Todos:</h3>
      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <b>{todo.title}</b> - {todo.description} ✅ {todo.completed ? "Done" : "Pending"}
          </li>
        ))}
      </ul>
    </div>
  );
}
