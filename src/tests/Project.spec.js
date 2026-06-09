const { Partner, Partnerpage } = require('../pages/Partner.js');
const { Project } = require('../pages/Project.js');
const { test, expect } = require('@playwright/test');
const { Loginpage } = require('../pages/Login.js');
const dataset = JSON.parse(JSON.stringify(require("../utils/data.json")));

test('Add Project from Admin Panel', async ({ page }) => {

    const login = new Loginpage(page);
    const partner = new Partnerpage(page);
    const project = new Project(page);
    await login.login(page, dataset.email, dataset.password);
    await partner.add_partner(page);
    await partner.enter_partner_name(page, 'Qa Automation');
    await partner.enter_SPOC_name(page, 'BhavyaPartnerSPOC');
    await partner.enter_SPOC_number(page);
    await partner.enter_SPOC_Email(page);
    await partner.add_partner_location(page, 'Haryana', 'Hisar', 'Hisar', 'All');
    await project.add_projectName(page, 'Automation Project');
    await project.assignprojectPartner(page, 'Qa Automation');
    await project.Project_dates(page);
    await project.search_project(page, 'Automation Project');
    await project.edit_project(page, 'Automation Project Edited');

    await project.delete_project(page, 'Automation Project');
    await page.getByRole('button', { name: 'Partners' }).click();
    await partner.delete_partner(page, 'Qa Automation');
});