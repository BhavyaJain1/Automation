const { test, expect } = require('@playwright/test');
const dataset = JSON.parse(JSON.stringify(require("../utils/data.json")));
import fs from "fs";

class FormManagement {

  constructor(page) {
    this.page = page;
    this.FormManagementHeading = page.locator('[class*="css-17057rx"]');
    this.FormManagementButton = page.getByRole('button', { name: 'Form Management' });
    this.export = page.getByRole('button', { name: 'Export' });
    this.exportSample = page.getByText('Sample');
   
    this.addFormButton = page.getByText('Add Form');
    this.form_Name = page.locator('//input[@class="MuiInputBase-input MuiOutlinedInput-input css-1x5jdmq"]');
    this.form_Category_Dropdown = page.getByRole('combobox', { name: 'Form Category' });
    this.projects_Dropdown = page.getByRole('combobox', { name: 'Select Projects' });
    this.search_field = page.locator('[class*="css-1uvydh2"]');
    this.search_button = page.locator('//button[@class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-1yxmbwk"]').first();
    this.filter_Button = page.locator('//span[@class="MuiBadge-root css-7vyq31"]');
    this.apply_Button = page.getByRole('button', { name: 'Apply' });
    this.addResponse = page.locator('svg[data-testid="AddIcon"]').nth(1);

  }
  async download_form(page, Option, fileName, Operation) {
    await expect(this.FormManagementHeading).toHaveText('Form Management');
    await this.export.click();
    await page.locator('li', { hasText: Option }).click({ force: true });


    const filePath = `/Users/bhavyajain/Documents/DFD Automation/dfd-automation/src/downloads/${fileName}`;
    const [download] = await Promise.all([
      page.waitForEvent('download'),
    ]);
    await download.saveAs(filePath);
    // verify
    if (Operation === "Verify") {
      if (!fs.existsSync(filePath)) {
        throw new Error("Export failed: file not found");
      }
    }
    if (Operation === "Delete") {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        console.log("Deleted:", filePath);
      }

    }
  }
  async add_form(page, form_Name, form_Category, project_Name) {
    {
      await this.FormManagementButton.click();
      await expect(this.FormManagementHeading).toHaveText('Form Management');
      await this.addFormButton.click();
      await this.form_Name.fill(form_Name);
      await this.form_Category_Dropdown.fill(form_Category);
      await page.getByRole('option', { name: form_Category }).click();
      //await page.getByText('Cancel').click();
      await this.projects_Dropdown.fill(project_Name);
      await page.getByRole('option', { name: project_Name }).click();
    }
  }
  async downloadSample_form(page, fileName, Operation) {
    await expect(this.FormManagementHeading).toHaveText('Form Management');

    await page.getByRole('button', { name: 'Add Form' }).click();
    await this.exportSample.click();
    const filePath = `/Users/bhavyajain/Documents/DFD Automation/dfd-automation/src/downloads/${fileName}`;
    const [download] = await Promise.all([
      page.waitForEvent('download'),
    ]);
    await download.saveAs(filePath);
    // verify
    if (Operation === "Verify") {
      if (!fs.existsSync(filePath)) {
        throw new Error("Export failed: file not found");
      }
    }
    if (Operation === "Delete") {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        console.log("Deleted:", filePath);
      }

    }
    await page.getByText('Cancel').click();
  }
  async upload_form(page, fileName) {

    const filePath = `/Users/bhavyajain/Documents/DFD Automation/dfd-automation/src/downloads/${fileName}`;
    await page.setInputFiles('input[type="file"]', filePath);
    await expect(page.getByText(fileName)).toBeVisible();
    await page.waitForTimeout(5000);
    await page.getByText('Save').click();
    await expect(page.getByText('Form saved successfully')).toBeVisible();
    await page.getByText('Ok').click();
  }
  async search_form(page, formName) {
    await this.search_field.fill(formName);
    await this.search_button.click();
    await page.locator("//tr//td[2]").waitFor({ state: 'visible' });// wait for search result
    await expect(page.locator("//tr//td[2]")).toHaveText(formName);// searched form name verification
    await this.search_field.clear();// clear search field
  }
  async filter_form(page, projectName) {
    await this.filter_Button.click();
    await page.getByRole('combobox').click();
    await page.getByRole('combobox').fill(projectName);
    await page.getByRole('option', { name: projectName }).click();
    await page.getByTitle('Close').click();
    await this.apply_Button.click({ force: true });
    await expect(page.locator("//tr//td[3]")).toHaveText(projectName);// searched form name ve  rification

  }
  async form_Menu(page, formName, action, edited_form_name, project_Name) {


    if (action === "edit" || action === "Edit") {
      await this.search_field.fill(formName);
      await this.search_button.click();
      const formRow = page.locator('tr', { hasText: formName });
      await expect(formRow).toBeVisible();
      formRow.locator('[class*="css-1df9ze7"]').click({ force: true });
      await page.locator('[data-testid="EditRoundedIcon"]').click();
      await expect(page.getByText('Edit Form')).toBeVisible();
      await this.form_Name.fill(edited_form_name);
      await page.getByText('Save').click();
      await expect(page.getByText('Form updated successfully')).toBeVisible();
      await page.getByText('Ok').click();
    }
    if (action === "delete" || action === "Delete") {
      await this.search_field.fill(formName);
      await this.search_button.click();
      const formRow = page.locator('tr', { hasText: formName });
      await expect(formRow).toBeVisible();
      formRow.locator('[class*="css-1df9ze7"]').click({ force: true });
      await page.locator('[data-testid="DeleteRoundedIcon"]').click();
      await expect(page.getByText('Are you sure you want to delete this form?')).toBeVisible();
      await page.getByText('Yes, Delete').click();
    }

    if (action === "copy" || action === "Copy") {
      await this.search_field.fill(formName);
      await this.search_button.click();
      const formRow = page.locator('tr', { hasText: formName });
      await expect(formRow).toBeVisible();
      formRow.locator('[class*="css-1df9ze7"]').click({ force: true });
      await page.locator('svg[data-testid="FileCopyIcon"]').click();
      await this.projects_Dropdown.fill('Automation Project');
      await page.getByRole('option', { name: 'Automation Project' }).click();
      await page.getByText('Save').click();
      await expect(page.getByText('Form saved successfully')).toBeVisible();
      await page.getByText('Ok').click();
    }
  }
  async add_question_radio_ques(page, counter, ques, response) {
    await page.getByText('+ Click here to add question').click();
    await page.locator("[class*='css-6zvoky']").nth(counter).click();
    await page.locator("[class*='css-6zvoky']").nth(counter).fill(ques);
    await page.getByText('View Properties').click();
    await page.locator("[class*='css-qiwgdb']").first().click();
    await page.getByRole('option', { name: 'Radio' }).click();
    await this.addResponse.click();
    await page.locator('input[placeholder="Add a response"]').fill(response);
    await page.locator('input[placeholder="Add a response"]').press('Enter');
    await page.getByText('Close').click();
  }
  async add_question_dropdown_ques(page, counter, ques, response) {
    await page.getByText('+ Click here to add question').click();
    await page.locator("[class*='css-6zvoky']").nth(counter).click();
    await page.locator("[class*='css-6zvoky']").nth(counter).fill(ques);
    await page.getByText('View Properties').nth(1).click();
    await page.locator("[class*='css-qiwgdb']").first().click();
    await page.getByRole('option', { name: 'Dropdown' }).click();
    await this.addResponse.click();
    await page.locator('input[placeholder="Add a response"]').fill(response);
    await page.locator('input[placeholder="Add a response"]').press('Enter');
    await page.getByText('Close').click();

  }
  async add_question_image_ques(page, counter, ques) {
    await page.getByText('+ Click here to add question').click();
    await page.locator("[class*='css-6zvoky']").nth(counter).click();
    await page.locator("[class*='css-6zvoky']").nth(counter).fill(ques);
    await page.getByText('View Properties').nth(2).click();
    await page.locator("[class*='css-qiwgdb']").first().click();
    await page.getByRole('option', { name: 'Image' }).click();
    await page.getByText('Close').click();
  }
  async add_question_text_ques(page, counter1, counter2, ques, text_ques_type, response) {
    await page.getByText('+ Click here to add question').click();
    await page.locator("[class*='css-6zvoky']").nth(counter1).click();
    await page.locator("[class*='css-6zvoky']").nth(counter1).fill(ques);
    await page.getByText('View Properties').nth(counter2).click();
    await page.locator("[class*='css-qiwgdb']").first().click();
    await page.getByRole('option', { name: 'Text' }).click();
    if (text_ques_type === "Date") {
      await page.locator("[class*='css-qiwgdb']").nth(1).click();
      await page.getByRole('option', { name: 'Date' }).click();
    }
    else if (text_ques_type === "MCQ") {
      await page.locator("[class*='css-qiwgdb']").nth(1).click();
      await page.getByRole('option', { name: 'MCQ' }).click();
    }
    else if (text_ques_type === "Quantity") {
      await page.locator("[class*='css-qiwgdb']").nth(1).click();
      await page.getByRole('option', { name: 'Quantity' }).click();
      await this.addResponse.click();
      await page.locator('input[placeholder="Add new unit"]').fill(response);
      await page.locator('input[placeholder="Add new unit"]').press('Enter');

    }
    await page.getByText('Close').click();
  }
  async add_question_audio_ques(page, counter, ques) {
    await page.getByText('+ Click here to add question').click();
    await page.locator("[class*='css-6zvoky']").nth(counter).click();
    await page.locator("[class*='css-6zvoky']").nth(counter).fill(ques);
    await page.getByText('View Properties').nth(6).click();
    await page.locator("[class*='css-qiwgdb']").first().click();
    await page.getByRole('option', { name: 'Audio' }).click();
    await page.getByText('Close').click();
  }
}

module.exports = { FormManagement };
