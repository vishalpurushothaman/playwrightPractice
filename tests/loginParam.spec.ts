import { expect } from '@playwright/test';
import {test} from './paramData';
import {users} from '../testData/users.json';

test.skip('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');

  await page.locator('[data-test="login-button"]').click();
});


const usernames = ['stanard_user', 'visual_user']

for (const username of usernames) {
  test.skip(`Valid Login with ${username}`, async({page}) =>{
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');

  await page.locator('[data-test="login-button"]').click();

  })
}


  test.skip('Parameterize project - Valid Login', async({page, username}) =>{
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');

  })




//     users.forEach((user, index) => {
//         test('Valid test data ', async ({page}) => {
//    // test('Valid Login as ${user.username}', async ({page}) => {
//         await page.goto('https://www.saucedemo.com/');
//   await page.locator('[data-test="username"]').click();
//   await page.locator('[data-test="username"]').fill(user.username);
//   await page.locator('[data-test="password"]').click();
//   await page.locator('[data-test="password"]').fill(user.password);

//   })
// })


users.forEach((user, index)  => {
    test(`Test Data using json parameter is ${user.username}`, async ( {page}) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill(user.username);
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill(user.password);
    })
})