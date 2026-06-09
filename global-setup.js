const { chromium } = require('@playwright/test');
const { Loginpage } = require('./src/pages/Login');
const dataset = require('./src/utils/data.json');

module.exports = async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  const login = new Loginpage(page);
  await login.login(dataset.email, dataset.password);

  await context.storageState({ path: 'auth.json' });

  await browser.close();
};
