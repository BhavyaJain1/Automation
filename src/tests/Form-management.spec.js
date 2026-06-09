const { test, expect } = require('@playwright/test');
const { Loginpage } = require('../pages/Login.js');
const { FormManagement } = require('../pages/Form-management.js');
const { Project } = require('../pages/Project.js');
const dataset = require("../utils/data.json");

test('Form Management Download', async ({ page }) => {

    const login = new Loginpage(page);
    const formManagement = new FormManagement(page);
    await login.login(page, dataset.email, dataset.password);
    await formManagement.download_form(page, 'Export All', 'Form Data Export.xlsx', "Verify");
    await formManagement.download_form(page, 'Export All', 'Form Data Export.xlsx', "Delete");

});
test('Add Form', async ({ page }) => {
    const login = new Loginpage(page);
    const formManagement = new FormManagement(page);
    const project = new Project(page);
    await login.login(page, dataset.email, dataset.password);

    await formManagement.add_form(page, 'Test Form', 'Land Information', 'Automation Project');
    await formManagement.downloadSample_form(page, 'Sample Form.xlsx', 'Verify');
    await formManagement.downloadSample_form(page, 'Sample Form.xlsx', 'Delete');
});
test('Form Management Download Sample', async ({ page }) => {

    const login = new Loginpage(page);
    const formManagement = new FormManagement(page);
    await login.login(page, dataset.email, dataset.password);
    await formManagement.downloadSample_form(page, 'Sample Form.xlsx', 'Verify');
    await formManagement.downloadSample_form(page, 'Sample Form.xlsx', 'Delete');
});
test('Form Management Upload', async ({ page }) => {
    const login = new Loginpage(page);
    const formManagement = new FormManagement(page);
    await login.login(page, dataset.email, dataset.password);
    await formManagement.add_form(page, 'Automation Test Form', 'Land Information', 'Automation Project');
    await formManagement.upload_form(page, 'Sample questions File.xlsx');
});

test('Form Management Search', async ({ page }) => {
    const login = new Loginpage(page);
    const formManagement = new FormManagement(page);
    await login.login(page, dataset.email, dataset.password);
    await formManagement.search_form(page, 'Automation Test Form');
});
test('Form Management Filter', async ({ page }) => {
    const login = new Loginpage(page);
    const formManagement = new FormManagement(page);
    await login.login(page, dataset.email, dataset.password);
    await formManagement.filter_form(page, 'Automation Project');
});
test('Form Management Menu', async ({ page }) => {
    const login = new Loginpage(page);
    const formManagement = new FormManagement(page);
    await login.login(page, dataset.email, dataset.password);
    await formManagement.form_Menu(page, 'Automation Test Form', 'copy', ' ');
    await formManagement.form_Menu(page, 'Copy of Automation Test Form', 'delete', '');
    await formManagement.form_Menu(page, 'Automation Test Form', 'edit', 'Automation Test Form Edited');
})

test('Add questions in form', async ({ page }) => {
    const login = new Loginpage(page);
    const formManagement = new FormManagement(page);
    await login.login(page, dataset.email, dataset.password);
    await formManagement.add_form(page, 'Automation Test Form2', 'Land Information', 'Automation Project')
    await formManagement.add_question_radio_ques(page, '0', 'Radio Question', 'Option A')
    await formManagement.add_question_dropdown_ques(page, '2', 'Dropdown', 'Option A')
    await formManagement.add_question_image_ques(page, '4', 'Image Question')
    await formManagement.add_question_text_ques(page, '6', '3', 'Text Question', 'Date')
    await formManagement.add_question_text_ques(page, '8', '4', 'Text Question', 'MCQ', 'Option A')
    await formManagement.add_question_text_ques(page, '10', '5', 'Text Question', 'Quantity', 'Option A')
    await formManagement.add_question_audio_ques(page, '12', 'Audio Question')




})