import { expect, test } from '@playwright/test'

test('thêm, hoàn thành và lọc công việc', async ({ page }) => {
  await page.goto('/')

  await page.getByLabel('Tên công việc').fill('Nộp báo cáo')
  await page.getByRole('button', { name: 'Thêm' }).click()

  await page.getByLabel('Tên công việc').fill('Ôn tập vấn đáp')
  await page.getByRole('button', { name: 'Thêm' }).click()

  await expect(page.getByText('Còn 2 việc')).toBeVisible()

  await page.getByRole('checkbox', { name: 'Nộp báo cáo' }).check()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()

  await page.getByRole('button', { name: 'Đã xong' }).click()
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()
  await expect(page.getByText('Ôn tập vấn đáp')).toBeHidden()

  await page.getByRole('button', { name: 'Chưa xong' }).click()
  await expect(page.getByText('Ôn tập vấn đáp')).toBeVisible()
  await expect(page.getByText('Nộp báo cáo')).toBeHidden()

  await page.getByRole('button', { name: 'Tất cả' }).click()
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()
  await expect(page.getByText('Ôn tập vấn đáp')).toBeVisible()
})

test('tải lại trang vẫn giữ nguyên danh sách công việc', async ({ page }) => {
  await page.goto('/')

  await page.getByLabel('Tên công việc').fill('Kiểm tra localStorage')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()

  await page.reload()

  await expect(page.getByText('Kiểm tra localStorage')).toBeVisible()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
})

test('xóa công việc khỏi danh sách', async ({ page }) => {
  await page.goto('/')

  await page.getByLabel('Tên công việc').fill('Việc cần xóa')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await expect(page.getByText('Việc cần xóa')).toBeVisible()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()

  await page.getByRole('button', { name: 'Xóa', exact: true }).click()
  await expect(page.getByText('Việc cần xóa')).toBeHidden()
  await expect(page.getByText('Còn 0 việc')).toBeVisible()
})

test('nhập tên rỗng sẽ hiện thông báo lỗi và không thêm việc', async ({ page }) => {
  await page.goto('/')

  await page.getByLabel('Tên công việc').fill('   ')
  await page.getByRole('button', { name: 'Thêm' }).click()

  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page.getByText('Còn 0 việc')).toBeVisible()
})