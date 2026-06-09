const { test, expect } = require('@playwright/test');
const { Loginpage } = require('../pages/Login.js');
const { Supervisior } = require('../pages/Supervisior.js');
const { Partner, Partnerpage } = require('../pages/Partner.js');

const dataset = require("../utils/data.json");

test('Add Supervisor from Admin Panel', async ({ page }) => {

    const login = new Loginpage(page);
    const supervisor = new Supervisior(page);
    const partner = new Partnerpage(page);

    await login.login(page, dataset.email, dataset.password);
    await partner.add_partner(page);
    await partner.enter_partner_name(page, 'Qa Automation ');
    await partner.enter_SPOC_name(page, 'BhavyaPartnerSPOC ');
    await partner.enter_SPOC_number(page);
    await partner.enter_SPOC_Email(page);
    await partner.add_partner_location(page, 'Haryana', 'Hisar', 'Hisar', 'All');

    await supervisor.add_supervisior(page, 'Taluka Head', 'Qa Automation', 'Haryana', 'Hisar', 'Hisar', 'All');
    await page.getByRole('button', { name: 'Supervisors' }).click();
    await supervisor.add_supervisior(page, 'District Head', 'Qa Automation', 'Haryana', 'Hisar', 'Hisar', 'All');
    await page.getByRole('button', { name: 'Supervisors' }).click();
    await supervisor.add_supervisior(page, 'State Head', 'Qa Automation', 'Haryana', 'Hisar', 'Hisar', 'All');

    await supervisor.search_supervisor(page, 'Automation State Head', 'State Head');
    await supervisor.search_supervisor(page, 'Automation District Head', 'District Head');
    await supervisor.search_supervisor(page, 'Automation Taluka Head', 'Taluka Head');

    await supervisor.filter_supervisor(page, 'State Head', 'Haryana', 'QA Automation');
    await supervisor.filter_supervisor(page, 'District Head', 'Hisar', 'QA Automation');
    await supervisor.filter_supervisor(page, 'Taluka Head', 'Hisar', 'QA Automation');

    await supervisor.edit_supervisor(page, 'Automation State Head', 'State Head', "Automation State Head Edited");
    await supervisor.edit_supervisor(page, 'Automation District Head', 'District Head', "Automation District Head Edited");
    await supervisor.edit_supervisor(page, 'Automation Taluka Head', 'Taluka Head', "Automation Taluka Head Edited");

    await supervisor.delete_supervisor(page, 'Automation State Head', 'State Head');
    await supervisor.delete_supervisor(page, 'Automation District Head', 'District Head');
    await supervisor.delete_supervisor(page, 'Automation Taluka Head', 'Taluka Head');



});


