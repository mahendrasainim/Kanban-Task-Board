import { COLUMNS } from '../App'

const PRIORITY_BORDER = {
  high: '2px solid #ef4444',
  medium: '2px solid #eab308',
  low: '2px solid #22c55e',
}

export function TaskCardPreview({ task }) {
  const otherColumns = Object.entries(COLUMNS).filter(
    ([id]) => id !== task.column
  )

  return (
    <div
      className="task-card dragging"
      data-priority={task.priority}
      style={{ opacity: 0.95, cursor: 'grabbing' }}
    >
      <div
        className="task-card-content"
        style={{ border: PRIORITY_BORDER[task.priority] || PRIORITY_BORDER.medium }}
      >
        <div className="task-card-header">
          <span className="task-priority-badge">{task.priority}</span>
          <span className="task-delete-btn" style={{ opacity: 0.5 }}>×</span>
        </div>
        <div className="task-card-body">
          <p className="task-text">{task.text}</p>
        </div>
        <div className="task-card-actions">
          {otherColumns.map(([columnId, columnTitle]) => (
            <span key={columnId} className="task-move-btn" style={{ opacity: 0.7 }}>
              → {columnTitle}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
