'use client';

import { useState, useEffect } from 'react';

type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    try {
      const res = await fetch('/api/todos');
      const data = await res.json();
      setTodos(data);
    } catch (error) {
      console.error('Failed to fetch todos:', error);
    } finally {
      setLoading(false);
    }
  }

  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || submitting) return;
    
    setSubmitting(true);
    try {
      const res = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim() }),
      });
      const newTodo = await res.json();
      setTodos([newTodo, ...todos]);
      setTitle('');
    } catch (error) {
      console.error('Failed to add todo:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !completed } : t));
    try {
      await fetch(`/api/todos/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !completed }),
      });
    } catch (error) {
      console.error('Failed to toggle todo:', error);
      fetchTodos();
    }
  };

  const deleteTodo = async (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
    try {
      await fetch(`/api/todos/${id}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.error('Failed to delete todo:', error);
      fetchTodos();
    }
  };

  return (
    <div className="container">
      <h1>Todo List</h1>
      
      <form className="add-form" onSubmit={addTodo}>
        <input 
          type="text"
          className="add-input"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={submitting}
        />
        <button type="submit" className="add-btn" disabled={!title.trim() || submitting}>
          {submitting ? '...' : 'Add'}
        </button>
      </form>

      {loading ? (
        <div className="empty-state">Loading...</div>
      ) : todos.length === 0 ? (
        <div className="empty-state">You have no tasks! 🎉</div>
      ) : (
        <div className="todo-list">
          {todos.map(todo => (
            <div key={todo.id} className="todo-item">
              <div className="todo-content">
                <input 
                  type="checkbox"
                  className="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id, todo.completed)}
                />
                <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
                  {todo.title}
                </span>
              </div>
              <button 
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
                aria-label="Delete todo"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
