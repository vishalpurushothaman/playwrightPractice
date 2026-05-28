import { test, expect } from '@playwright/test';

test.describe('Alert Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://testautomationpractice.blogspot.com/')        
    })

test('simple Alert Test', async ({page}) => {

    
    await page.getByRole('button', {name: 'Simple Alert'}).click()
    page.on('dialog', async (alertBox) => {
        const alertText = alertBox.message()
        expect(alertText).toBe('I am an alert box!')
        await alertBox.accept()
    })

})



test('Confirmation Alert Test dismiss', async ({page}) => {

    
    
    page.on('dialog', async (alertBox) => {
        const alertText = alertBox.message()
        expect(alertText).toBe('Press a button!')
        await alertBox.dismiss()
    })

    await page.getByRole('button', { name: 'Confirmation Alert' }).click()
    
})


test('Prompt Alert Test', async ({page}) => {

    
    
    page.on('dialog', async (promptalertBox) => {
        const alrtmessage = promptalertBox.message()
        expect(alrtmessage).toBe('Please enter your name:')
         //console.log(alrtmessage)
        promptalertBox.accept('Vishal')
        
        const msg =await page.locator('#demo').textContent()
        console.log(msg)
        
    })

    await page.getByRole('button', { name: 'Prompt Alert' }).click()
    
})
})