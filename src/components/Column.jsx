import { useDroppable } from '@dnd-kit/core'
import { TaskCard } from './TaskCard'

export function Column({ id, title, tasks, onDelete, onMove, onUpdate }) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div
      ref={setNodeRef}
      className={`column ${isOver ? 'drag-over' : ''}`}
    >
      <h2 className="column-title">{title}</h2>
      <div className="column-tasks">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDelete}
            onMove={onMove}
            onUpdate={onUpdate}
          />
        ))}
      </div>
    </div>
  )
}
