import { test, expect } from '@playwright/test';

test('Sample Locator Text', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

const pwLink = page. getByRole('link', { name: 'PlaywrightPractice' })
await pwLink.click()

await expect(page).toHaveTitle(/PlaywrightPractice/)
const username = page.getByRole('textbox', { name: 'Username:' })
await username.fill('TestUser')

expect(await username.inputValue()).toBe('TestUser')

await page.getByRole('button', { name: 'START' }).click()
const stopBtn = page.getByRole('button', { name: 'STOP' })
expect(await stopBtn.innerText()).toBe('STOP')

//await page.getByPlaceholder('Enter EMail')
})


test('Locators using filters', async({page}) =>{
    await page.goto('https://www.demoblaze.com/')
    await page.waitForTimeout(10000)
    const itemsLink = page.locator('.card-block a')
    const itemsCount  = await itemsLink.count()
    //expect(itemsCount).toBe(9)

    await expect(itemsLink).toHaveCount(9)

    console.log('Getting the text of all items: ', await itemsLink.allInnerTexts() )


    //Method1 : To get all text text and selct an items

    for ( let i =0; i< itemsCount; i++) {
        
        const itemText = await itemsLink.nth(i).textContent()
        console.log('Item Text', itemText)

        if(itemText?.trim() === 'Samsung galaxy s6')  {
            await itemsLink.nth(i).click()
            break
        }
    }

    // await page.waitForTimeout(2000)

    //Method 2: To get all text and select an item
//     const texts = await itemsLink.evaluateAll(list =>
//         list.map(item => item.textContent)
//    )
//    console.log('All Texts: ', texts)
//    await itemsLink.nth(0).click()
//    await page.waitForTimeout(2000)

   //Method3: Using filter to select an item

//    await itemsLink.filter({hasText: 'Samsung galaxy s6'}).click()
//    await page.waitForTimeout(2000)


//    await expect(page.getByRole('heading', {name: 'Samsung galaxy s6'})).toBeVisible()
})