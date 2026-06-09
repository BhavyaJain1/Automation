const { test, expect } = require('@playwright/test');
const dataset = JSON.parse(JSON.stringify(require("../utils/data.json")));

function randomEmail() {
    const chars = 'abcdefghijklmnopqrstuvwxyz1234567890';
    let string = '';
    for (let i = 0; i < 10; i++) {
        string += chars[Math.floor(Math.random() * chars.length)];
    }
    return string + '@mailinator.com';
}
function random10DigitNumber() {
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

class Supervisior {


    constructor(page) {
        this.page = page;
        this.supervisordropdown = page.getByRole('button', { name: 'Supervisors' });
        this.supervisorButton = page.locator("[class*='css-th64r0']");
        this.supervisior_Name = page.locator("(//input[@class='MuiInputBase-input MuiOutlinedInput-input css-1x5jdmq'])[1]");
        this.supervisior_ErrorMsg = page.locator("[class*='css-v7esy']").first();
        this.addSupervisorButton = page.locator('button[name="add"]');
        this.supervisior_Number = page.locator("//input[@class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedStart css-1ixds2g']");
        this.supervisiorNumberErrorMsg = page.locator("[class*='css-v7esy']").nth(1);
        this.supervisior_Email_Field = page.locator("(//input[@class='MuiInputBase-input MuiOutlinedInput-input css-1x5jdmq'])[2]");
        this.supervisiorEmailErrorMsg = page.locator("[class*='css-v7esy']").nth(2);
        this.supervisorRoleDropdown = page.getByRole('combobox', { name: 'Without label' });
        this.partnerDropdown = page.getByRole('combobox', { name: 'Select Partner' });
        this.State_dropdown = page.locator("[class*='css-1uvydh2']").nth(2);
        this.District_dropdown = page.locator("[class*='css-1uvydh2']").nth(3);
        this.Taluka_dropdown = page.locator("[class*='css-1uvydh2']").nth(4);

        this.saveBtn = page.getByRole('button', { name: 'Save' });
        this.okBtn = page.locator('//button[contains(text(),"Ok")]');

        this.search_field = page.locator('[class*="css-1uvydh2"]');
        this.search_button = page.locator('//button[@class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-1yxmbwk"]');
        this.filter_Button = page.locator('//span[@class="MuiBadge-root css-7vyq31"]');
        this.filter_State_input = page.locator("//input[@class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd MuiAutocomplete-input MuiAutocomplete-inputFocused css-1uvydh2']").first();
        this.filter_Partner_input = page.locator("//input[@class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd MuiAutocomplete-input MuiAutocomplete-inputFocused css-1uvydh2']").nth(0);
        this.filter_Apply_button = page.locator('button[name="Apply Filter"]');

    }

    async add_supervisior(page, supervisorRole, partnerName, State_opt, District_opt, Taluka_opt, Village_opt) {


        if (supervisorRole == 'State Head') {
            const SupervisorRole = this.supervisorButton.nth(0);
            //await expect(SupervisorRole).toBeHidden();
            await this.supervisordropdown.click();
            await expect(SupervisorRole).toHaveText('State Head');
            await SupervisorRole.click();
            await this.addSupervisorButton.click();
        }
        else if (supervisorRole == 'District Head') {
            const SupervisorRole = this.supervisorButton.nth(1);
            // await expect(SupervisorRole).toBeHidden();
            await this.supervisordropdown.click();
            await expect(SupervisorRole).toHaveText('District Head');
            await SupervisorRole.click();
            await this.addSupervisorButton.click();
        }
        else if (supervisorRole == 'Taluka Head') {
            const SupervisorRole = this.supervisorButton.nth(2);
            //await expect(SupervisorRole).toBeHidden();
            await this.supervisordropdown.click();
            await expect(SupervisorRole).toHaveText('Taluka Head');
            await SupervisorRole.click();
            await this.addSupervisorButton.click();

        }
        await expect(await page.locator("[class*='css-17057']")).toBeVisible();
        await expect(await page.locator("[class*='css-17057']")).toHaveText('Supervisors');
        //Supervisior name field validation
        await this.supervisior_Name.fill('!@#$%%##');
        await expect(this.supervisior_ErrorMsg).toHaveText('Special characters are not allowed in Supervisor Name');// special characters validation message verification
        await expect(this.supervisior_ErrorMsg).toBeVisible();
        await this.supervisior_Name.fill('    ');
        await expect(this.supervisior_ErrorMsg).toHaveText('Supervisor Name can\'t be empty');// empty space validation message verification
        await expect(this.supervisior_ErrorMsg).toBeVisible();
        await this.supervisior_Name.fill('Automation ' + supervisorRole);
        //Supervisior number field validation
        await this.supervisior_Number.fill('111');
        await expect(page.locator("[class*='css-v7esy']").nth(1)).toHaveText('Phone number should be 10 digits');// special characters validation message verification
        await expect(this.supervisiorNumberErrorMsg).toBeVisible();
        await this.supervisior_Number.fill('    ');
        await expect(this.supervisiorNumberErrorMsg).toHaveText('Phone number can\'t be empty');// empty space validation message verification
        await expect(this.supervisiorNumberErrorMsg).toBeVisible();
        await this.supervisior_Number.fill(random10DigitNumber());

        //supervisior email field validation
        await this.supervisior_Email_Field.fill('qqwweerr');
        await expect(page.locator("[class*='css-v7esy']").nth(2)).toHaveText('Invalid Email');// invalid email validation message verification
        await expect(this.supervisiorEmailErrorMsg).toBeVisible();
        await this.supervisior_Email_Field.fill('');
        await expect(page.locator("[class*='css-v7esy']").nth(2)).toHaveText('Email can\'t be empty');// empty space validation message verification
        await expect(this.supervisiorEmailErrorMsg).toBeVisible();
        await this.supervisior_Email_Field.fill(randomEmail());
        //Select supervisor role
        await this.supervisorRoleDropdown.click();
        await page.getByRole('option', { name: supervisorRole }).click()
        //Select partner
        await this.partnerDropdown.click();
        await this.partnerDropdown.fill(partnerName);
        await page.getByRole('option', { name: partnerName }).click();
        //Select location based on supervisor role
        if (supervisorRole == 'State Head') {
            await this.State_dropdown.click();
            await this.page.getByRole('option', { name: State_opt }).click();
        }
        else if (supervisorRole == 'District Head') {

            await this.District_dropdown.click();
            await this.page.getByRole('option', { name: District_opt }).click();
            await page.getByTitle('Close').click();
        }
        else if (supervisorRole == 'Taluka Head') {
            await expect(this.Taluka_dropdown).toBeEnabled();
            await this.Taluka_dropdown.click();
            await this.page.getByRole('option', { name: Taluka_opt }).click();
        }

        await this.saveBtn.click();
        await this.okBtn.click();
        await this.saveBtn.click();
        await this.okBtn.click();



    }

    async search_supervisor(page, supervisorName, supervisorRole) {
        // await this.supervisordropdown.click();
        if (supervisorRole == 'State Head') {
            const SupervisorRole = this.supervisorButton.nth(0);
            await SupervisorRole.click();
        }
        else if (supervisorRole == 'District Head') {
            const SupervisorRole = this.supervisorButton.nth(1);
            await SupervisorRole.click();
        }
        else if (supervisorRole == 'Taluka Head') {
            const SupervisorRole = this.supervisorButton.nth(2);
            await SupervisorRole.click();
        }

        this.search_field.fill(supervisorName);
        await this.search_button.click();
        await page.locator("//tr//td[2]").waitFor({ state: 'visible' });// wait for search result
        await expect(page.locator("//tr//td[2]")).toContainText(supervisorName);// searched supervisor name verification
        await this.search_field.clear();


    }
    async filter_supervisor(page, supervisorRole, location, partner) {
        if (supervisorRole == 'State Head') {
            const SupervisorRole = this.supervisorButton.nth(0);
            await SupervisorRole.click();
            this.filter_Button = page.locator('//span[@class="MuiBadge-root css-7vyq31"]').click();
            this.filter_State_input.fill(location);
            await page.getByRole('option', { name: location }).click();
            this.filter_Partner_input.click();
            this.filter_Partner_input.fill(partner)
            await page.getByRole('option', { name: partner }).click();
            await this.filter_Apply_button.click();
            await page.locator('tr', { hasText: partner }).waitFor({ state: 'visible' });
            await page.locator('tr', { hasText: location }).waitFor({ state: 'visible' });


        }
        else if (supervisorRole == 'District Head') {
            const SupervisorRole = this.supervisorButton.nth(1);
            await SupervisorRole.click();
            this.filter_Button = page.locator('//span[@class="MuiBadge-root css-7vyq31"]').click();
            this.filter_State_input.fill(location);
            await page.getByRole('option', { name: location }).click();
            this.filter_Partner_input.click();
            this.filter_Partner_input.fill(partner)
            await page.getByRole('option', { name: partner }).click();
            await this.filter_Apply_button.click();
            await page.locator('tr', { hasText: partner }).waitFor({ state: 'visible' });
            await page.locator('tr', { hasText: location }).waitFor({ state: 'visible' });


        }
        else if (supervisorRole == 'Taluka Head') {
            const SupervisorRole = this.supervisorButton.nth(2);
            await SupervisorRole.click();
            this.filter_Button = page.locator('//span[@class="MuiBadge-root css-7vyq31"]').click();
            this.filter_State_input.fill(location);
            await page.getByRole('option', { name: location }).click();
            this.filter_Partner_input.click();
            this.filter_Partner_input.fill(partner)
            await page.getByRole('option', { name: partner }).click();
            await this.filter_Apply_button.click();
            await page.locator('tr', { hasText: partner }).waitFor({ state: 'visible' });
            await page.locator('tr', { hasText: location }).waitFor({ state: 'visible' });


        }
    }
    async edit_supervisor(page, supervisorName, supervisorRole, editedSupervisorName) {

        if (supervisorRole == 'State Head') {
            const SupervisorRole = this.supervisorButton.nth(0);
            await SupervisorRole.click();
        }
        else if (supervisorRole == 'District Head') {
            const SupervisorRole = this.supervisorButton.nth(1);
            await SupervisorRole.click();
        }
        else if (supervisorRole == 'Taluka Head') {
            const SupervisorRole = this.supervisorButton.nth(2);
            await SupervisorRole.click();
        }
        this.search_field.fill(supervisorName);
        await this.search_button.click();
        const row = page.locator('tr', { hasText: supervisorName });//Verify that filtered partner is visible
        await expect(row).toBeVisible();
        // Click on edit button of the filtered partner
        await row.locator('svg[data-testid="EditRoundedIcon"]').click();
        await expect(page.locator('[class*="css-7vy65v"]')).toHaveText('Edit Supervisor');// Edit partner heading text verification
        await this.supervisior_Name.fill(editedSupervisorName);// Edit partner name
        await this.saveBtn.click();// Click on save button after editing partner
        await this.okBtn.click();// Click on Ok button of confirmation popup
    }
    async delete_supervisor(page, supervisorName, supervisorRole, editedSupervisorName) {

        if (supervisorRole == 'State Head') {
            const SupervisorRole = this.supervisorButton.nth(0);
            await SupervisorRole.click();
        }
        else if (supervisorRole == 'District Head') {
            const SupervisorRole = this.supervisorButton.nth(1);
            await SupervisorRole.click();
        }
        else if (supervisorRole == 'Taluka Head') {
            const SupervisorRole = this.supervisorButton.nth(2);
            await SupervisorRole.click();
        }
        this.search_field.fill(supervisorName);
        await this.search_button.click();
        const row = page.locator('tr', { hasText: supervisorName });//Verify that filtered partner is visible
        await expect(row).toBeVisible();
        // Click on edit button of the filtered partner
        await row.locator('svg[data-testid="DeleteRoundedIcon"]').click();
        await page.locator('//button[contains(text(),"Yes, Delete")]').click();// Click on confirm button to delete partner


    }
}


module.exports = { Supervisior };
