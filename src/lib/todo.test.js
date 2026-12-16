import { beforeEach, describe, expect, it } from 'vitest'
import {
  countRemaining,
  createTask,
  filterTasks,
  loadTasks,
  removeTask,
  toggleTask,
  clearCompletedTasks,
} from './todo'

describe('todo logic', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('từ chối tên rỗng hoặc chỉ có khoảng trắng (biên 0 ký tự)', () => {
    expect(() => createTask('')).toThrow()
    expect(() => createTask('   ')).toThrow()
  })

  it('chấp nhận tên có 1 ký tự (biên 1) và cắt khoảng trắng thừa', () => {
    const single = createTask('a')
    expect(single.title).toBe('a')
    expect(single.done).toBe(false)

    const trimmed = createTask('  Mua sữa  ')
    expect(trimmed.title).toBe('Mua sữa')
  })

  it('chấp nhận tên đúng 100 ký tự (biên 100)', () => {
    const task = createTask('a'.repeat(100))
    expect(task.title).toHaveLength(100)
  })

  it('từ chối tên 101 ký tự (biên 101)', () => {
    expect(() => createTask('a'.repeat(101))).toThrow()
  })

  it('đảo trạng thái hoàn thành đúng công việc', () => {
    const tasks = [
      { id: '1', title: 'Việc 1', done: false },
      { id: '2', title: 'Việc 2', done: false },
    ]
    const updated = toggleTask(tasks, '1')
    expect(updated[0].done).toBe(true)
    expect(updated[1].done).toBe(false)
  })

  it('xóa công việc theo id', () => {
    const tasks = [
      { id: '1', title: 'Việc 1', done: false },
      { id: '2', title: 'Việc 2', done: true },
    ]
    const updated = removeTask(tasks, '1')
    expect(updated).toEqual([{ id: '2', title: 'Việc 2', done: true }])
  })

  it('lọc công việc theo trạng thái all, active, done', () => {
    const tasks = [
      { id: '1', title: 'Việc 1', done: false },
      { id: '2', title: 'Việc 2', done: true },
    ]
    expect(filterTasks(tasks, 'all')).toHaveLength(2)
    expect(filterTasks(tasks, 'active').map((t) => t.id)).toEqual(['1'])
    expect(filterTasks(tasks, 'done').map((t) => t.id)).toEqual(['2'])
  })

  it('đếm số công việc chưa hoàn thành', () => {
    const tasks = [
      { id: '1', title: 'Việc 1', done: false },
      { id: '2', title: 'Việc 2', done: true },
      { id: '3', title: 'Việc 3', done: false },
    ]
    expect(countRemaining(tasks)).toBe(2)
  })

  it('đọc danh sách công việc từ localStorage khóa todos', () => {
    expect(loadTasks()).toEqual([])

    const saved = [{ id: '1', title: 'Đọc sách', done: false }]
    localStorage.setItem('todos', JSON.stringify(saved))
    expect(loadTasks()).toEqual(saved)
  })
})

  it('xóa toàn bộ các công việc đã hoàn thành', () => {
    const tasks = [
      { id: '1', title: 'Việc 1', done: false },
      { id: '2', title: 'Việc 2', done: true },
      { id: '3', title: 'Việc 3', done: true },
    ]
    expect(clearCompletedTasks(tasks)).toEqual([
      { id: '1', title: 'Việc 1', done: false },
    ])
  })