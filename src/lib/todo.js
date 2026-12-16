export function loadTasks() {
  return JSON.parse(localStorage.getItem('todos') ?? '[]')
}

export function createTask(title) {
  const trimmed = String(title ?? '').trim()
  if (trimmed.length === 0) {
    throw new Error('Tên công việc không được để trống')
  }
  if (trimmed.length > 100) {
    throw new Error('Tên công việc không được vượt quá 100 ký tự')
  }

  const id =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`

  return {
    id,
    title: trimmed,
    done: false,
  }
}

export function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task,
  )
}

export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id)
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') {
    return tasks.filter((task) => !task.done)
  }
  if (filter === 'done') {
    return tasks.filter((task) => task.done)
  }
  return tasks
}

export function countRemaining(tasks) {
  return tasks.filter((task) => !task.done).length
}

export function clearCompletedTasks(tasks) {
  return tasks.filter((task) => !task.done)
}