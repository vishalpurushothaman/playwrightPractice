import { test, expect } from '@playwright/test';


test.describe.configure({mode: "parallel"})
test.describe('Dropdown Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://testautomationpractice.blogspot.com/')        
    })

test('single dropdown Test', async ({page}) => {
   
    const singleSel = page.locator('#country')
    singleSel.scrollIntoViewIfNeeded()
    await singleSel.selectOption( {index: 9})
    await page.waitForTimeout(2000)
    expect (await singleSel.inputValue()).toBe('india')
})

test('multi dropdown', async({ page}) => {
    const mulSel = page.locator('#animals')
    mulSel.scrollIntoViewIfNeeded()
   await mulSel.selectOption(
[{label : 'Cheetah'},
    {index : 4},
    {value: 'lion'}
]
   )
   await page.waitForTimeout(2000)
})
})