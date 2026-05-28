import { test, expect } from '@playwright/test';

test('Assertions Test', {tag: "@SmokeTest"}, async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    await expect(page).toHaveURL(/blogspot/)
    await expect(page).toHaveTitle(/Testing/)
    await expect(page).not.toHaveTitle(/Playwright/)


   // await expect.soft(page.locator('h6')).toBeVisible()
    const pageHeading = page.locator('h1')
    await expect(pageHeading).toBeVisible()
    //await expect(pageHeading.textContent()).toBe('')
    
    console.log('PageHeader Text.....', await pageHeading.textContent())
    await expect(pageHeading).toContainText('Automation Testing Practice')

})

