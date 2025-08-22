import React, { useState, useCallback, useMemo } from "react";

const TodoInput = React.memo(function TodoInput({ onAddTodo }) {
  console.log("TodoInput rendered");
  const [task, setTask] = useState("");

  return (
    <div>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={() => { onAddTodo(task); setTask(""); }}>Add</button>
    </div>
  );
});

const TodoItem = React.memo(function TodoItem({ todo, onDeleteTodo, onEditTodo }) {
  console.log(`TodoItem rendered: ${todo.id}`);
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  return (
    <li>
      {isEditing ? (
        <>
          <input value={newText} onChange={(e) => setNewText(e.target.value)} />
          <button onClick={() => { onEditTodo(todo.id, newText); setIsEditing(false); }}>Save</button>
          <button onClick={() => setIsEditing(false)}> Cancel </button>
        </>
      ) : (
        <>
          {todo.text}
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={() => onDeleteTodo(todo.id)}>Delete</button>
        </>
      )}
    </li>
  );
});

const TodoList = React.memo(function TodoList({ todos, onDeleteTodo, onEditTodo }) {
  console.log("TodoList rendered");
  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onDeleteTodo={onDeleteTodo} onEditTodo={onEditTodo} />
      ))}
    </ul>
  );
});

export default function App() {
  const [todos, setTodos] = useState([]);

  const onAddTodo = useCallback((text) => {
    if (text.trim() === "") return;
    setTodos((prev) => [...prev, { id: Date.now(), text }]);
  }, []);

  const onDeleteTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const onEditTodo = useCallback((id, newText) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  }, []);

  const totalCount = useMemo(() => todos.length, [todos]);

  return (
    <div>
      <h1>Todo App (Optimized)</h1>
      <TodoInput onAddTodo={onAddTodo} />
      <TodoList todos={todos} onDeleteTodo={onDeleteTodo} onEditTodo={onEditTodo} />
      <p>Total tasks: {totalCount}</p>
    </div>
  );
}
