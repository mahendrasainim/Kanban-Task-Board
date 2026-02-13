import { useState, useEffect, useCallback } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { TaskCard } from './components/TaskCard'
import { TaskCardPreview } from './components/TaskCardPreview'
import { Column } from './components/Column'
import { SearchBar } from './components/SearchBar'
import { AddTaskInput } from './components/AddTaskInput'
import './App.css'

const COLUMNS = {
  todo: 'To Do',
  inProgress: 'In Progress',
  done: 'Done',
}

const PRIORITIES = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
}

const loadTasks = () => {
  try {
    const saved = localStorage.getItem('kanban-tasks')
    if (saved) {
      return JSON.parse(saved)
    }
  } catch (e) {
    console.warn('Failed to load tasks:', e)
  }
  return []
}

const saveTasks = (tasks) => {
  try {
    localStorage.setItem('kanban-tasks', JSON.stringify(tasks))
  } catch (e) {
    console.warn('Failed to save tasks:', e)
  }
}

function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = useCallback((text, priority = 'medium') => {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      column: 'todo',
      priority,
      createdAt: Date.now(),
    }
    setTasks((prev) => [newTask, ...prev])
  }, [])

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
    setActiveId(null)
  }, [])

  const moveTask = useCallback((id, targetColumn) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, column: targetColumn } : t))
    )
  }, [])

  const updateTask = useCallback((id, updates) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    )
  }, [])

  const handleDragStart = (event) => {
    setActiveId(event.active.id)
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    setActiveId(null)
    if (!over) return
    const taskId = active.id
    const overId = over.id
    if (overId && ['todo', 'inProgress', 'done'].includes(overId)) {
      moveTask(taskId, overId)
    }
  }

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  )

  const filteredTasks = searchQuery.trim()
    ? tasks.filter((t) =>
        t.text.toLowerCase().includes(searchQuery.toLowerCase().trim())
      )
    : tasks

  const getTasksByColumn = (columnId) =>
    filteredTasks.filter((t) => t.column === columnId)

  const activeTask = activeId ? tasks.find((t) => t.id === activeId) : null

  return (
    <div className="app">
      <header className="app-header">
        <h1>Kanban Task Board</h1>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </header>

      <AddTaskInput onAdd={addTask} />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="board">
          {Object.entries(COLUMNS).map(([columnId, columnTitle]) => (
            <Column
              key={columnId}
              id={columnId}
              title={columnTitle}
              tasks={getTasksByColumn(columnId)}
              onDelete={deleteTask}
              onMove={moveTask}
              onUpdate={updateTask}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask ? <TaskCardPreview task={activeTask} /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  )
}

export default App
export { COLUMNS, PRIORITIES }
