import { useState, useRef, useEffect } from 'react'
import { useDraggable } from '@dnd-kit/core'
import { COLUMNS } from '../App'

const PRIORITY_BORDER = {
  high: '2px solid #ef4444',
  medium: '2px solid #eab308',
  low: '2px solid #22c55e',
}

export function TaskCard({ task, onDelete, onMove, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(task.text)
  const inputRef = useRef(null)

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  })

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
  }

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleSave = () => {
    const trimmed = editValue.trim()
    if (trimmed) {
      onUpdate(task.id, { text: trimmed })
    } else {
      setEditValue(task.text)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') {
      setEditValue(task.text)
      setIsEditing(false)
    }
  }

  const otherColumns = Object.entries(COLUMNS).filter(
    ([id]) => id !== task.column
  )

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="task-card"
      data-priority={task.priority}
    >
      <div
        className="task-card-content"
        style={{ border: PRIORITY_BORDER[task.priority] || PRIORITY_BORDER.medium }}
      >
        <div className="task-card-header">
          <span className="task-priority-badge">{task.priority}</span>
          <button
            className="task-delete-btn"
            onClick={() => onDelete(task.id)}
            aria-label="Delete task"
          >
            ×
          </button>
        </div>

        <div
          className="task-card-body"
          {...attributes}
          {...listeners}
        >
          {isEditing ? (
            <input
              ref={inputRef}
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleSave}
              onKeyDown={handleKeyDown}
              className="task-edit-input"
            />
          ) : (
            <p
              className="task-text"
              onClick={() => setIsEditing(true)}
              title="Click to edit"
            >
              {task.text}
            </p>
          )}
        </div>

        <div className="task-card-actions">
          {otherColumns.map(([columnId, columnTitle]) => (
            <button
              key={columnId}
              className="task-move-btn"
              onClick={() => onMove(task.id, columnId)}
            >
              → {columnTitle}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
