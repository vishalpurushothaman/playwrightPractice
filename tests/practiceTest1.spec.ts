import { test, expect } from '@playwright/test';


test.describe('practice Test1', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.demoblaze.com/')   
            await page.getByRole('link', { name: 'Log in' }).click()
    //page.waitForTimeout(2000)
    let username = 'Purushothaman'
    await page.locator('#loginusername').fill(username)
   await  page.locator('#loginpassword').fill('Krishnan25')
   await page.getByRole('button', { name: 'Log in' }).click()
   await page.waitForTimeout(2000)     
    })

test('LoginTest', async ({page}) => {


    let welcomemsg = await page.locator('#nameofuser').textContent()
    expect(welcomemsg).toBe('Welcome ' + 'Purushothaman')
})

test('Add to Cart', async ({page}) => {
    const homebtn = page.getByRole('link', { name: 'Home (current)' })
    const prod1 = 'Nokia lumia 1520'
    const prod2 = 'Nexus 6'
    const itemsLink = page.locator('.card-block a')
    await itemsLink.filter({hasText: prod1}).click()

    await page.getByRole('link', { name: 'Add to cart' }).click()
    //await page.getByRole('button', {name: 'Simple Alert'}).click()
    page.on('dialog', async (alertBox) => {
        const alertText = alertBox.message()
        //expect(alertText).toBe('I am an alert box!')
        await alertBox.accept()

    await homebtn.click()
    await itemsLink.filter({hasText: prod2}).click()
    //expect page.getByRole('heading', {name = prod2})
    const expprod = page.locator('.product-content .name')
     expect(expprod).toBe(prod2)
    //page.getByRole('heading', { name: 'Nokia lumia' })


    //await page.waitForTimeout(2000)

    await page.getByRole('link', { name: 'Cart', exact: true }).click()
})
})
})