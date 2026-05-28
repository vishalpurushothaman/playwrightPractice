import { test, expect } from '@playwright/test';

test.describe('Various Mouse Actions', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://testautomationpractice.blogspot.com/')        
    })

test('DoubleClickTest', async ({page}) => {
    await page.getByRole('button', {name: 'Copy Text'}).dblclick()

    await expect(page.locator('#field2')).toHaveValue('Hello World!')
    await page.locator('#field2').click({ button: 'right'})
    await page.waitForTimeout(2000)
})
test('Move to Element and Click Test', async ({page}) => {
    await page.getByRole('button', {name: 'Point me'}).hover()
     await page.getByRole('link', {name: 'Laptops'}).click()

})

test('Scroll to Element Test', async ({ page}) =>{
    await page.mouse.wheel(0, 1200)
    await page.waitForTimeout(2000)
})

})