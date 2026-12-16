import { useEffect, useState } from 'react'
import {
  countRemaining,
  createTask,
  filterTasks,
  loadTasks,
  removeTask,
  toggleTask,
  clearCompletedTasks,
} from './lib/todo'
import './App.css'

const FILTERS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'active', label: 'Chưa xong' },
  { id: 'done', label: 'Đã xong' },
]

function App() {
  const [tasks, setTasks] = useState(() => loadTasks())
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(tasks))
  }, [tasks])

  function handleSubmit(event) {
    event.preventDefault()
    try {
      const nextTask = createTask(title)
      setTasks((prev) => [...prev, nextTask])
      setTitle('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  function handleToggle(id) {
    setTasks((prev) => toggleTask(prev, id))
  }

  function handleRemove(id) {
    setTasks((prev) => removeTask(prev, id))
  }

  function handleClearCompleted() {
    setTasks((prev) => clearCompletedTasks(prev))
  }
  const visibleTasks = filterTasks(tasks, filter)
  const remaining = countRemaining(tasks)
  const hasCompleted = tasks.some((task) => task.done)

  return (
    <main className="todo-app">
      <header className="todo-header">
        <h1>Quản lý công việc cá nhân</h1>
        <p className="todo-subtitle">Ứng dụng Todo thực hành CI/CD</p>
      </header>

      <form className="todo-form" onSubmit={handleSubmit} noValidate>
        <div className="input-group">
          <label htmlFor="task-title">Tên công việc</label>
          <div className="input-row">
            <input
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                if (error) setError('')
              }}
              placeholder="Nhập tên công việc (1–100 ký tự)..."
            />
            <button type="submit" className="btn-primary">
              Thêm
            </button>
          </div>
        </div>
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}
      </form>

      <section className="todo-controls" aria-label="Bộ lọc và thống kê">
        <div className="filter-group" role="group" aria-label="Lọc công việc">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`btn-filter ${filter === item.id ? 'active' : ''}`}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="todo-summary">
          <p className="remaining-count">Còn {remaining} việc</p>
          {hasCompleted && (
            <button
              type="button"
              className="btn-clear-done"
              onClick={handleClearCompleted}
            >
              Dọn mục hoàn thành
            </button>
          )}
        </div>
      </section>

      <ul className="todo-list">
        {visibleTasks.length === 0 ? (
          <li className="todo-empty">Chưa có công việc nào trong mục này.</li>
        ) : (
          visibleTasks.map((task) => {
            const checkboxId = `todo-${task.id}`
            return (
              <li
                key={task.id}
                className={`todo-item ${task.done ? 'done' : ''}`}
              >
                <div className="todo-check">
                  <input
                    id={checkboxId}
                    type="checkbox"
                    checked={task.done}
                    onChange={() => handleToggle(task.id)}
                  />
                  <label htmlFor={checkboxId}>{task.title}</label>
                </div>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => handleRemove(task.id)}
                >
                  Xóa
                </button>
              </li>
            )
          })
        )}
      </ul>
    </main>
  )
}

export default App

