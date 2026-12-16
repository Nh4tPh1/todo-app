import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('thêm việc mới, cập nhật bộ đếm và lưu vào localStorage', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Tên công việc'), 'Mua sữa')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))

    expect(screen.getByText('Mua sữa')).toBeInTheDocument()
    expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
    expect(screen.getByLabelText('Tên công việc')).toHaveValue('')

    const stored = JSON.parse(localStorage.getItem('todos'))
    expect(stored).toHaveLength(1)
    expect(stored[0].title).toBe('Mua sữa')
  })

  it('hiển thị thông báo lỗi và không thêm khi tên không hợp lệ', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Tên công việc'), '   ')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))

    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
  })

  it('đánh dấu hoàn thành, lọc và xóa công việc', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByLabelText('Tên công việc')
    const addButton = screen.getByRole('button', { name: 'Thêm' })

    await user.type(input, 'Viết báo cáo')
    await user.click(addButton)
    await user.type(input, 'Chạy test')
    await user.click(addButton)

    expect(screen.getByText('Còn 2 việc')).toBeInTheDocument()

    await user.click(screen.getByRole('checkbox', { name: 'Viết báo cáo' }))
    expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Chưa xong' }))
    expect(screen.queryByText('Viết báo cáo')).not.toBeInTheDocument()
    expect(screen.getByText('Chạy test')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Đã xong' }))
    expect(screen.getByText('Viết báo cáo')).toBeInTheDocument()
    expect(screen.queryByText('Chạy test')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Xóa' }))
    expect(screen.queryByText('Viết báo cáo')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Tất cả' }))
    expect(screen.getByText('Chạy test')).toBeInTheDocument()
  })
  
  it('báo lỗi khi tên vượt quá 100 ký tự và xóa lỗi khi người dùng gõ lại', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByLabelText('Tên công việc')
    await user.type(input, 'a'.repeat(101))
    await user.click(screen.getByRole('button', { name: 'Thêm' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Tên công việc không được vượt quá 100 ký tự',
    )
    expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()

    await user.type(input, 'b')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('hiển thị nút dọn mục hoàn thành khi có việc hoàn thành và xóa đúng các việc đó', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(
      screen.queryByRole('button', { name: 'Dọn mục hoàn thành' }),
    ).not.toBeInTheDocument()

    const input = screen.getByLabelText('Tên công việc')
    await user.type(input, 'Việc giữ lại')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))
    await user.type(input, 'Việc đã làm')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))

    await user.click(screen.getByRole('checkbox', { name: 'Việc đã làm' }))

    const clearButton = screen.getByRole('button', { name: 'Dọn mục hoàn thành' })
    await user.click(clearButton)

    expect(screen.queryByText('Việc đã làm')).not.toBeInTheDocument()
    expect(screen.getByText('Việc giữ lại')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Dọn mục hoàn thành' }),
    ).not.toBeInTheDocument()
  })
})
