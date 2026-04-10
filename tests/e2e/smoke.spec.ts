import { test, expect } from '@playwright/test'

test('home renders hero and featured projects', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByText('Knowledge Base')).toBeVisible()
})

test('projects page lists all projects', async ({ page }) => {
  await page.goto('/projects')
  await expect(page.getByRole('heading', { name: 'Projects', level: 1 })).toBeVisible()
  await expect(page.getByText('ApplyAgent')).toBeVisible()
  await expect(page.getByText('PetMeet')).toBeVisible()
})

test('case study renders MDX', async ({ page }) => {
  await page.goto('/projects/knowledge-base')
  await expect(page.getByRole('heading', { name: 'Knowledge Base' })).toBeVisible()
  await expect(page.getByText('Reciprocal Rank Fusion')).toBeVisible()
})

test('contact form validation', async ({ page }) => {
  await page.goto('/contact')
  await expect(page.getByPlaceholder('Your name')).toBeVisible()
  await expect(page.getByPlaceholder('Your email')).toBeVisible()
  await expect(page.getByPlaceholder('Message')).toBeVisible()
})
