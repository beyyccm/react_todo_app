import { useEffect, useRef, useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)
  const inputRef = useRef(null)

  useEffect(() => {
    if (editing) {
      setDraft(todo.text)
      setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [editing, todo.text])

  function commit() {
    const trimmed = draft.trim()
    if (trimmed) onEdit(todo.id, trimmed)
    setEditing(false)
  }

  return (
    <li className={`${todo.done ? 'completed' : ''} ${editing ? 'editing' : ''}`.trim()}>
      {editing ? (
        <input
          ref={inputRef}
          className="edit"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit()
            if (e.key === 'Escape') setEditing(false)
          }}
        />
      ) : (
        <div className="view">
          <input className="toggle" type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
          <label onDoubleClick={() => setEditing(true)}>{todo.text}</label>
          <button className="destroy" onClick={() => onDelete(todo.id)} aria-label="Delete todo" />
        </div>
      )}
    </li>
  )
}
