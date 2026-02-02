import { useEffect, useMemo, useState } from 'react'
import Filters from './Filters.jsx'
import TodoItem from './TodoItem.jsx'
import { loadTodos, saveTodos } from './storage.js'

const seed = [
  { id: crypto.randomUUID(), done: true, text: 'Taste JavaScript' },
  { id: crypto.randomUUID(), done: true, text: 'Code furiously' },
  { id: crypto.randomUUID(), done: false, text: 'Promote Mavo' },
  { id: crypto.randomUUID(), done: false, text: 'Give talks' },
  { id: crypto.randomUUID(), done: true, text: 'Write tutorials' },
  { id: crypto.randomUUID(), done: false, text: 'Have a life!' },
]

export default function TodoApp() {
  const [todos, setTodos] = useState(() => loadTodos() ?? seed)
  const [newTodo, setNewTodo] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  useEffect(() => saveTodos(todos), [todos])

  const todoLeft = useMemo(() => todos.filter((t) => !t.done).length, [todos])
  const todoDone = useMemo(() => todos.filter((t) => t.done).length, [todos])

  const visible = useMemo(() => {
    if (activeFilter === 'active') return todos.filter((t) => !t.done)
    if (activeFilter === 'completed') return todos.filter((t) => t.done)
    return todos
  }, [todos, activeFilter])

  function addTodo(text) {
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos((p) => [{ id: crypto.randomUUID(), done: false, text: trimmed }, ...p])
  }

  return (
    <>
      <section className="todoapp">
        <header className="header">
          <h1>todos</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              addTodo(newTodo)
              setNewTodo('')
            }}
          >
            <input
              className="new-todo"
              placeholder="What needs to be done?"
              autoFocus
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
            />
          </form>
        </header>

        {todos.length > 0 && (
          <section className="main">
            <input
              id="toggle-all"
              className="toggle-all"
              type="checkbox"
              checked={todoLeft === 0}
              onChange={(e) => setTodos((p) => p.map((t) => ({ ...t, done: e.target.checked })))}
            />
            <label htmlFor="toggle-all">Mark all as complete</label>

            <ul className="todo-list">
              {visible.map((t) => (
                <TodoItem
                  key={t.id}
                  todo={t}
                  onToggle={(id) => setTodos((p) => p.map((x) => (x.id === id ? { ...x, done: !x.done } : x)))}
                  onDelete={(id) => setTodos((p) => p.filter((x) => x.id !== id))}
                  onEdit={(id, text) => setTodos((p) => p.map((x) => (x.id === id ? { ...x, text } : x)))}
                />
              ))}
            </ul>
          </section>
        )}

        {todos.length > 0 && (
          <footer className="footer">
            <span className="todo-count">{todoLeft} {todoLeft === 1 ? 'item' : 'items'} left</span>
            <Filters activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
            {todoDone > 0 && (
              <button className="clear-completed" onClick={() => setTodos((p) => p.filter((t) => !t.done))}>
                Clear completed
              </button>
            )}
          </footer>
        )}
      </section>

      <footer className="info">
        <p>Double-click to edit a todo</p>
        <p>Created for React ToDo Assignment</p>
        <p>
          Inspired by <a href="http://todomvc.com" target="_blank" rel="noreferrer">TodoMVC</a>
        </p>
      </footer>
    </>
  )
}
