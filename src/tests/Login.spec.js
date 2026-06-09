const { test, expect } = require('@playwright/test');
const { Loginpage } = require('../pages/Login.js');

const dataset = JSON.parse(JSON.stringify(require("../utils/data.json")));
test('ValidLogin Test', async ({ page }) => {
   const loginpage = new Loginpage(page);
   //Valid login
   await loginpage.login(page, dataset.email, dataset.password);
   await expect(await page.locator('[class*="css-17057"]')).toHaveText('Form Management')
   await loginpage.logout(page);
   await page.close();
})
test('Invalid Login Test with wrong user ID', async ({ page }) => {
   const loginpage = new Loginpage(page);
   await loginpage.login(page, dataset.email1, dataset.password);
   await expect(page.locator('[style*="opacity"]')).toHaveText('Inactive User');
   await page.close();
})
test('Blank Password Login Test', async ({ page }) => {
   const loginpage = new Loginpage(page);
   await loginpage.login(page, dataset.email2, dataset.password2);
   await loginpage.blankLogin(page);
   await page.close();
})
test('Invalid Login Test with wrong password', async ({ page }) => {
   const loginpage = new Loginpage(page);
   await loginpage.login(page, dataset.email, dataset.password1);
   await console.log(page.locator('[style*="opacity"]').textContent());
   await expect(page.locator('[style*="opacity"]')).toHaveText('Wrong username or password');
   await page.screenshot({ path: 'screenshot.png' }); 
   await page.close();
})
