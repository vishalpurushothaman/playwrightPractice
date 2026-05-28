import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

    //npx plsywright codegen demo.playwright.dev/todomvc
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('learning');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('playwright');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('training');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('session');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByRole('heading', { name: 'todos' }).click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByText('learning').click();
  await page.getByText('playwright').click();
  await page.getByText('training').click();
  await page.getByText('session').click();
  await page.getByRole('listitem').filter({ hasText: 'learning' }).getByLabel('Toggle Todo').check();
  await page.getByRole('listitem').filter({ hasText: 'playwright' }).getByLabel('Toggle Todo').check();
  await page.getByRole('listitem').filter({ hasText: 'training' }).getByLabel('Toggle Todo').check();
  await page.getByText('All Active Completed').click();
});