import { test, expect } from '@playwright/test';

test.describe('Popup Window test', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://testautomationpractice.blogspot.com/')        
    })

test('New Window Test Method1', async ({page}) => { 
//Method 1
    const [newPage] = await Promise.all([
        page.waitForEvent('popup'),
        await page.getByRole('button', {name: 'New Tab'}).click()
    ])
    await newPage.waitForLoadState()
    await expect(newPage).toHaveTitle(/SDET-QA/)

})

test('New Window Test Method2', async ({page}) => { 
    // Method 2
    const popupPromise = page.waitForEvent('popup')
    await page.getByRole('button', {name: 'New Tab'}).click();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    await expect(popup).toHaveTitle(/SDET-QA/)

})


test('New Window Test Method3', async ({page}) => {
    // Method 3
    //page.on('popup')
    
    page.on('popup', async (popupWin) => {
        popupWin.waitForLoadState()
        await expect(popupWin).toHaveTitle(/SDET-QA/)
    })
    await page.getByRole('button', {name: 'New Tab'}).click();
    await page.waitForTimeout(3000)



})

})