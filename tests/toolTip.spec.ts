import { test, expect } from '@playwright/test';

test.use({
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'on',
})


test.fail('Tooltip and frame Test',{
    annotation: {
        type : 'issue',
        description: ' Producing flasky result'
    }
},
     async ({page}) => {

    await page.goto('https://jqueryui.com/tooltip/')
    const frameOne = page.frameLocator('.demo-frame')
    const ageInp = frameOne.locator('#age')
    await ageInp.hover()
    const tooltip= frameOne.getByRole('tooltip')
    console.log(await tooltip.textContent())
    expect(await tooltip.textContent()).toContain('We ask for your age only')
    expect(await tooltip.textContent()).toContain('We ask for your ages only')
})


test('Autocomplete', {tag: "@SmokeTest @Regression"} ,async ({page}) => {
    const expText = "JavaScript"
    await page.goto('https://jqueryui.com/autocomplete/')
    const frameOne = page.frameLocator('.demo-frame')
    const autoInp = frameOne.locator('#tags')
    await autoInp.fill('as')
    const suggesList = frameOne.locator('ul#ui-id-1 li')
    await page.waitForTimeout(2000)
    expect(suggesList).toHaveCount(4)
    const suggesCount = await suggesList.count()
    console.log('Suggestion Count: ', suggesCount )


    for (let i = 0; i < suggesCount; i++) {

        const suggesText = await suggesList.nth(i).textContent()
         console.log(suggesText)
        if(suggesText?.trim() === expText) {
           
            await suggesList.nth(i).click()
            break
        }
    }
    //console.log(autoInp)
        await expect(autoInp).toHaveValue(expText)
       // await expect(autoInp).toHaveValue('')
})