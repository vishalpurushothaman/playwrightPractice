import { test, expect } from '@playwright/test';

test.describe('Autowait Tests', () => {
    test.beforeEach(async () => {
    //test.setTimeout(60000);      
    })

test('Auto Wait', async ({page}) => {
    //test.setTimeout(15000)
    await page.goto('http://uitestingplayground.com/ajax')
    await page.locator('#ajaxButton').click()

    const txtElem = page.locator('.bg-success')
    const txtMsg = await txtElem.textContent()
        await expect(txtElem).toHaveText('Data loaded with AJAX get request.', {timeout : 18000})
    //await expect(txtElem).toHaveText('Data loaded with AJAX get request.')
    await page.waitForTimeout(2000)


    
})


test('Page load', async ({page}) => {
    test.setTimeout(25000)
    await page.goto('http://uitestingplayground.com/')

    await page.getByRole('link', {name : 'Load Delay'}).click()

    page.waitForLoadState('domcontentloaded')
    await page.getByRole('button').click()
})

})