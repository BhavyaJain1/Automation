const { test, expect } = require('@playwright/test');
const dataset = JSON.parse(JSON.stringify(require("../utils/data.json")));

class Homepage {
    async verify_Homepage_structure(page) {

        await expect(page.locator('[class*="css-17057"]')).toBeVisible();// Form Management heading is visible
        await expect(page.locator('[class*="css-17057"]')).toHaveText('Form Management');// Form Management heading text verification
        await expect(page.locator('[aria-controls*="menu-appbar"]')).toBeVisible();//User icon is visible

        //Admin panel test
        await expect(page.locator("//div[contains(@class,'css-1a52l7r')]//div[2]")).toBeVisible();// Admin Panel is visible
        await expect(page.locator("//div[contains(@class,'css-1a52l7r')]//div[2]")).toHaveText('Admin Panel');// Admin Panel text verification
        await expect(page.locator("[class*='MuiCollapse-entered']")).toBeVisible();// Admin Panel dropdown is expanded verification
        await page.locator('text=Admin Panel').click();// Click on Admin Panel text to collapse
        await expect(page.locator("[class*='MuiCollapse-entered']")).toBeHidden(); // Admin Panel dropdown is not expanded verification 
        await page.locator('text=Admin Panel').click();
        //Verify the submenu items under Admin Panel
        const submenu = page.locator('.MuiCollapse-root.MuiCollapse-entered');
        await expect(submenu.locator('.MuiListItemText-primary')).toHaveText(['Partners', 'Projects', 'Form Management', 'Supervisors', 'App Users', 'Location', 'Submitted Forms', 'Roles and Permissions']);
        await expect(page.locator("[class*='css-189rmpg']")).toBeVisible();// Help button is visible
        await expect(page.locator("[class*='css-189rmpg']")).toHaveText('Help');// Help icon is text verification

        //Pagination Verification
        await expect(page.locator('[class*="css-1chpzqh"]')).toBeVisible();
        await expect(page.locator('[class*="css-1chpzqh"]')).toContainText('10');// Pagination text verification
        await expect(page.locator('button[aria-label="Go to previous page"]')).toBeVisible();
        await expect(page.locator('button[aria-label="Go to previous page"]')).toBeDisabled();
        await expect(page.locator('button[aria-label="Go to next page"]')).toBeVisible();// Next button visibility verification
        await expect(page.locator('button[aria-label="Go to next page"]')).toBeEnabled();// Next button enabled verification
        //Navigate to next page
        await page.locator('button[aria-label="Go to next page"]').click();
        await expect(page.locator('button[aria-label="Go to previous page"]')).toBeEnabled();// Previous button enabled verification after navigating to next page
        await expect(page.locator('[class*="css-1chpzqh"]')).toContainText('20');// Pagination text verification
        //Navigate back to previous page
        await page.locator('button[aria-label="Go to previous page"]').click();
        await expect(page.locator('button[aria-label="Go to previous page"]')).toBeDisabled();// Previous button disabled verification after navigating back to previous page
        await expect(page.locator('[class*="css-1chpzqh"]')).toContainText('10');// Pagination text verification


        await page.waitForTimeout(5000);


    }




}
module.exports = { Homepage };