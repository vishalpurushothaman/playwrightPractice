import { test, expect } from '@playwright/test';

test.describe('Screenshot Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://testautomationpractice.blogspot.com/')        
    })

test('Sample Screenshot', async ({page}) => {
    await page.screenshot({ path: './screenshots/fullpage.png', fullPage: true})
    await page.screenshot({ path: './screenshots/viewpage.png'})
    await page.locator('#colors').screenshot({ path: './screenshots/element.png'})
})

})
