import { useState } from "react";
import {Trash,Pencil,Check} from 'lucide-react'

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  const addTodo = () => {
    if (!input.trim()) return;

    if (editId) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, text: input } : todo
        )
      );
      setEditId(null);
    } else {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
    }

    setInput("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const editTodo = (todo) => {
    setInput(todo.text);
    setEditId(todo.id);
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold text-center mb-5">Todo App</h2>
      {/* input  */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter todo..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
        />
        <button
          onClick={addTodo}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* Todo List */}
      <ul className="space-y-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-lg shadow-sm"
          >
            <span
              className={`text-lg ${
                todo.completed ? "line-through text-gray-500" : "text-gray-800"
              }`}
            >
              {todo.text}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => toggleTodo(todo.id)}
                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                <Check />
              </button>

              <button
                onClick={() => editTodo(todo)}
                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
              >
                <Pencil />
              </button>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
              >
                <Trash />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
