import { test, expect } from '@playwright/test';
import { products } from '../testData/products.json';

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

for (const product of products) {
  test(`Add to Cart ${product.name}`, async({page}) =>{
                const homebtn = page.getByRole('link', { name: 'Home (current)' })

   
                const itemsLink = page.locator('.card-block a')
                await itemsLink.filter({hasText: product.name}).click()

                await page.getByRole('link', { name: 'Add to cart' }).click()
                page.on('dialog', async (alertBox) => {
                    const alertText = alertBox.message()
                    //expect(alertText).toBe('I am an alert box!')
                    await alertBox.accept()
                    })


                await page.getByRole('link', { name: 'Cart', exact: true }).click()

                await homebtn.click()
            })

}


})