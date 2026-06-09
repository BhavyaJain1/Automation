const { test, expect } = require('@playwright/test');
const { Loginpage } = require('../pages/Login.js');
const { Homepage } = require('../pages/Homepage.js');
const dataset = JSON.parse(JSON.stringify(require("../utils/data.json")));

test('validate Homepage', async ({ page }) => {
    const login = new Loginpage(page);
    const home = new Homepage(page);
    await login.login(page, dataset.email, dataset.password);
    await home.verify_Homepage_structure(page);
})