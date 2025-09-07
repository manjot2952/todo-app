import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { CreateTodo } from './components/CreateTodo'
import { Todo } from './components/Todo'


function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/todos")
      .then(async (res) => {
        const json = await res.json();
        setTodos(json.todos);
      })
      .catch((err) => console.error("Error fetching todos:", err));
  }, []);

  return (
    <div className="container">
      <h1>My Todo App</h1>
      <CreateTodo />
      <Todo todos={todos} />
    </div>
  );
}

export default App;