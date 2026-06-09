const { test, expect } = require('@playwright/test');
const { Loginpage } = require('../pages/Login.js');
const { Homepage } = require('../pages/Homepage.js');
const { Partnerpage } = require('../pages/Partner.js');
const dataset = JSON.parse(JSON.stringify(require("../utils/data.json")));

test('Add Partner from Admin Panel', async ({ page }) => {

    const login = new Loginpage(page);
    const home = new Homepage(page);
    const partner = new Partnerpage(page);
    await login.login(page, dataset.email, dataset.password);
    await partner.add_partner(page);
    await partner.enter_partner_name(page, 'Qa Automation ');
    await partner.enter_SPOC_name(page, 'BhavyaPartnerSPOC ');
    await partner.enter_SPOC_number(page);
    await partner.enter_SPOC_Email(page);
    await partner.add_partner_location(page, 'Haryana', 'Hisar', 'Hisar', 'All');
    await page.waitForTimeout(5000);


})

test('Search Partner', async ({ page }) => {
    const login = new Loginpage(page);
    const home = new Homepage(page);
    const partner = new Partnerpage(page);
    await login.login(page, dataset.email, dataset.password);
    await partner.search_partner(page, 'Qa Automation');


})
test('Search Partner with filters', async ({ page }) => {
    const login = new Loginpage(page);
    const home = new Homepage(page);
    const partner = new Partnerpage(page);
    await login.login(page, dataset.email, dataset.password);
    await partner.partner_filters(page, 'Haryana')


});
test('Edit Partner', async ({ page }) => {
    const login = new Loginpage(page);
    const home = new Homepage(page);
    const partner = new Partnerpage(page);
    await login.login(page, dataset.email, dataset.password);
    await partner.search_partner(page, 'Qa Automation');
    await partner.edit_partner(page, 'Qa Automation Edited');
});
test('Delete Partner', async ({ page }) => {
    const login = new Loginpage(page);
    const home = new Homepage(page);
    const partner = new Partnerpage(page);
    await login.login(page, dataset.email, dataset.password);
    await partner.search_partner(page, 'Qa Automation');
    await partner.delete_partner(page, 'Qa Automation');
});

