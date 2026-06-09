
const { test, expect } = require('@playwright/test');
const dataset = JSON.parse(JSON.stringify(require("../utils/data.json")));

class Loginpage {

    constructor(page) {
        this.email = page.locator("[id=email]")
        this.password = page.locator("[id='password']")
        this.submit = page.locator("[type='submit']")
        this.sign_in = page.getByText("Sign in")
        this.forget_password = page.getByText("Forgot Password?")

    }

    // login if logged out
    async login(page, email, password) {

        await page.goto(dataset.url)
        await expect(page).toHaveTitle('Agri AI Collect')

        await page.getByAltText("logo").waitFor({ state: 'visible' })
        await this.email.fill(email)
        await this.password.fill(password)
        await this.sign_in.click()

    }
    async logout(page) {
        await page.locator("data-testid=PersonIcon").click();
        await page.getByRole('button', { name: 'Cancel' }).hover();
        await page.getByRole('button', { name: 'Yes, Sign Out' }).hover();
        await page.getByRole('button', { name: 'Yes, Sign Out' }).click();



    }
    async blankLogin(page) {
        await expect(page).toHaveTitle('Agri AI Collect')

        await page.getByAltText("logo").waitFor({ state: 'visible' });

        // await page.locator('id="email-helper-text"').waitFor({ state: 'visible' })
        await expect(page.locator('#email-helper-text')).toHaveText('Username is required');
        await expect(page.locator('#password-helper-text')).toHaveText('Password is required');
    }
    async apiLogin(request) {
        apiContext = await request.newContext();
    const response = await apiContext.get('http://ai-collect-dev.wadhwaniai.org/api/services/account/login?username=bhavya&password=bhavyaadmin%40123', logincredentials);
    const responseJSON = await response.json();
    console.log(responseJSON);
    token = responseJSON.token;
    await expect(response.status()).toBe(200);
    await console.log("Token:", token);
    }
}
module.exports = { Loginpage };