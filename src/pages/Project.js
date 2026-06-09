const { test, expect } = require('@playwright/test');
const dataset = JSON.parse(JSON.stringify(require("../utils/data.json")));

class Project {

    constructor(page) {
        this.page = page;
        this.projectButton = page.getByRole('button', { name: 'Projects' });
        this.addProjectButton = page.locator('button[name="add"]');
        this.projectName = page.locator("(//input[@class='MuiInputBase-input MuiOutlinedInput-input css-1x5jdmq'])");
        this.projectErrorMsg = page.locator("[class*='css-v7esy']");
        this.partnerDropdown = page.getByRole('combobox', { name: 'Select Partner' });
        this.saveBtn = page.getByRole('button', { name: 'Save' });
        this.okBtn = page.locator('//button[contains(text(),"Ok")]');
        this.search_field = page.locator('[class*="css-1uvydh2"]');
        this.search_button = page.locator('//button[@class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-1yxmbwk"]');

    }

    async add_projectName(page, projectName) {
        await this.projectButton.click();
        await expect(await page.locator("[class*='css-17057']")).toBeVisible();
        await expect(await page.locator("[class*='css-17057']")).toHaveText('Projects');
        await this.addProjectButton.click();
        await this.projectName.fill('');
        await expect(this.projectErrorMsg).toHaveText("Project Name can\'t be empty");// empty field validation message verification
        await expect(this.projectErrorMsg).toBeVisible();
        await this.projectName.fill('!@#$%%##');
        await expect(this.projectErrorMsg).toHaveText('Special characters are not allowed in Project Name');// special characters validation message verification
        await expect(this.projectErrorMsg).toBeVisible();
        await this.projectName.fill(projectName);


    }
    async assignprojectPartner(page, partnerName) {
        await this.partnerDropdown.click();
        await this.partnerDropdown.fill(partnerName);
        await page.getByRole('option', { name: partnerName }).click();
    }
    async Project_dates(page) {
         await page.waitForTimeout(5000);// wait for date validation message to be visible after clicking on save button without selecting dates
        await this.saveBtn.click();
       
        await expect(await page.locator(" //h2[contains(text(), 'Project end date should be greater than start date')]")).toBeVisible();// date validation message verification
        // await expect (await page.locator("//h2//span")).toBeVisible();
      await this.okBtn.click();
        await page.getByLabel(/date/i).nth(1).click();
        await page.getByRole('gridcell', { selected: true }).locator('xpath=following::button[@role="gridcell" and not(@disabled)]').first().click();
        await this.saveBtn.click();
        await expect(page.getByText('Project created successfully')).toBeVisible();// project added success message verification
        await this.okBtn.click();
    }
    async search_project(page, projectName) {
        await this.search_field.fill(projectName);
        await page.waitForTimeout(1000);// wait for search result to be visible after typing in search field
        await this.search_button.click();
        await page.waitForTimeout(1000);// wait for search result to be visible after clicking on search button

        await page.locator("//tr//td[2]").waitFor({ state: 'visible' });// wait for search result
        await expect(page.locator("//tr//td[2]")).toHaveText(projectName);// searched partner name verification
        await this.search_field.clear();// clear search field


    }
    async edit_project(page, edited_project_name) {

        const row = page.locator('tr', { hasText: 'Qa Automation' });//Verify that filtered partner is visible
        await expect(row).toBeVisible();
        await page.waitForTimeout(1000);// wait for edit and delete icons to be visible after search result is visible
        await row.locator('svg[data-testid="EditRoundedIcon"]').click();//click on edit icon of the searched partner
        await expect(page.locator('[class*="css-1djf1i3"]')).toHaveText('Edit Project');// Edit partner heading text verification
        await this.projectName.fill(edited_project_name);// Edit partner name
        await this.saveBtn.click();
        await this.okBtn.click();// Click on save button
        await page.waitForTimeout(5000);// wait for search field to be visible after editing partner
    }
    async delete_project(page, edited_project_name) {
        await this.projectButton.click();   
        
        await this.search_field.fill(edited_project_name);// Search the edited partner
        await this.search_button.click();// Click on search button
        const row = page.locator('tr', { hasText: edited_project_name });//Verify that filtered partner is visible
        await expect(row).toBeVisible();
        await row.locator('svg[data-testid="EditRoundedIcon"]').click();//click on edit icon of the searched partner
        // changing project dates before deleting project as project with current date cannot be deleted so need to future date for start date
        await page.getByLabel(/date/i).nth(0).click();
        await page.getByRole('gridcell', { selected: true }).locator('xpath=following::button[@role="gridcell" and not(@disabled)]').first().click();//selected next day
        await page.getByLabel(/date/i).nth(1).click();
        await page.getByRole('gridcell', { selected: true }).locator('xpath=following::button[@role="gridcell" and not(@disabled)]').nth(1).click();//selected day after next
        await this.saveBtn.click();//save the changed dates
        await this.okBtn.click();// Click on ok button

        await row.locator('svg[data-testid="DeleteRoundedIcon"]').click();//click on delete icon of the searched partner
        await expect(page.locator('//div//h2')).toHaveText('Are you sure you want to delete this project?');// Delete confirmation popup text verification
        await page.locator('//button[contains(text(),"Yes, Delete")]').click();// Click on confirm button to delete partner
    }
}

module.exports = { Project };