# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\bookingAPITest.spec.ts >> API Test - CRUD Methods >> Fetch all booking
- Location: tests\APITesting\bookingAPITest.spec.ts:4:13

# Error details

```
TypeError: apiRequestContext.get: Invalid URL
```

# Test source

```ts
  1  | import { test, expect, request } from '@playwright/test';
  2  | 
  3  | test.describe('API Test - CRUD Methods', () => {
  4  |         test('Fetch all booking', async( { request})=> {
> 5  |             const response = await request.get('/booking')
     |                                            ^ TypeError: apiRequestContext.get: Invalid URL
  6  |             const resStatus = response.status()
  7  |             console.log(resStatus)
  8  |             expect(response.status()).toBe(200)
  9  |             expect(response.ok()).toBeTruthy()
  10 |             const headers = response.headers()
  11 |             console.log('Headers......', headers['content-type'])
  12 |             expect(headers['content-type']).toEqual('application/json; charset=utf-8')
  13 |             const jsonData = await response.json()
  14 |             console.log('JSON data list .....', jsonData)
  15 |         })
  16 | })
```