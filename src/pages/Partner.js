const { test, expect } = require('@playwright/test');
const dataset = JSON.parse(JSON.stringify(require("../utils/data.json")));
function random10DigitNumber() {
   return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}
function randomEmail() {
   const chars = 'abcdefghijklmnopqrstuvwxyz1234567890';
   let string = '';
   for (let i = 0; i < 10; i++) {
      string += chars[Math.floor(Math.random() * chars.length)];
   }
   return string + '@mailinator.com';
}
function random2DigitNumber() {
   return Math.floor(10 + Math.random() * 90).toString();
}

class Partnerpage {
   constructor(page) {
      this.page = page;
      this.partner_button = page.getByRole('button', { name: 'Partners' })
      this.add_partner_button = page.locator('button[name="add"]')
      this.partner_Name = page.locator("(//input[@class='MuiInputBase-input MuiOutlinedInput-input css-1x5jdmq'])[1]");
      this.partnerErrorMsg = page.locator("[class*='css-v7esy']").first();

      this.spoc_Name = page.locator("(//input[@class='MuiInputBase-input MuiOutlinedInput-input css-1x5jdmq'])[2]");
      this.spocNameErrorMsg = page.locator("[class*='css-v7esy']").nth(1);
      
      this.spocErrorMsg = page.locator("[class*='css-v7esy']").nth(1);


      this.spoc_Number = page.locator("//input[@class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedStart css-1ixds2g']");
      this.spocNumberErrorMsg = page.locator("[class*='css-v7esy']").nth(2);

      this.spoc_Email_Field = page.locator("(//input[@class='MuiInputBase-input MuiOutlinedInput-input css-1x5jdmq'])[3]");
      this.spocEmailErrorMsg = page.locator("[class*='css-v7esy']").nth(3);

      this.State_dropdown = page.getByLabel('Select State');
      this.District_dropdown = page.getByLabel('Select District');
      this.Taluka_dropdown = page.getByLabel('Select Taluka');
      this.Village_dropdown2 = page.getByLabel('Select Villages');
      this.Village_dropdown = page.getByRole('combobox', { name: 'Select Villages' });


      this.cancel_btn = page.locator('button[name="cancel"]');
      this.save_btn = page.locator('button[name="save"]');
      this.search_field = page.locator('[class*="css-1uvydh2"]');
      this.search_button = page.locator('//button[@class="MuiButtonBase-root MuiIconButton-root MuiIconButton-sizeMedium css-1yxmbwk"]');
      this.filter_Button = page.locator('//span[@class="MuiBadge-root css-7vyq31"]');
      this.filter_State_input = page.locator("//input[@class='MuiInputBase-input MuiOutlinedInput-input MuiInputBase-inputAdornedEnd MuiAutocomplete-input MuiAutocomplete-inputFocused css-1uvydh2']")
      this.filter_Apply_button = page.locator('button[name="Apply Filter"]');
      this.save_btn = page.locator('(//button[@name="add"])[2]');
      this.okBtn = page.locator('//button[contains(text(),"Ok")]');





      //this.mob = random10DigitNumber();
      // this.email = randomEmail();
      //this.random2Digit = random2DigitNumber();
      console.log(this.mob);
      console.log(this.email);
      console.log(this.random2Digit);

   }
   async add_partner(page) {

      await this.partner_button.click();
      await expect(this.page.locator('[class*="css-17057"]')).toHaveText('Partners');// Partners heading text verification
      await expect(this.add_partner_button).toHaveText('Add Partner');// Add partner button text verification
      await this.add_partner_button.click();
      await expect(this.page.locator('[class*="css-7vy65v"]')).toHaveText('Add Partner');// Add partner heading text verification
      await expect(this.page.locator('[class*="css-1anx036"]')).toHaveText('Collapse');// UnCollapse section verification
      await this.page.locator('[class*="css-1anx036"]').click();// Collapse button text verification
      await expect(this.page.locator('[class*="css-1anx036"]')).toHaveText('Partner Details');// Collapsed section Partner Details text verification
      await this.page.locator('[class*="css-1anx036"]').click();
      await this.cancel_btn.click();
      await this.add_partner_button.click();
      await expect(this.page.locator('[class*="css-7vy65v"]')).toHaveText('Add Partner');

   }
   async enter_partner_name(page, name) {
      await this.partner_Name.fill('!@#$%%##');
      await expect(this.partnerErrorMsg).toHaveText('Partner characters are not allowed in SPOC Name');// special characters validation message verification
      await expect(this.partnerErrorMsg).toBeVisible();
      await this.partner_Name.fill('    ');
      await expect(this.partnerErrorMsg).toHaveText('Partner Name can\'t be empty');// empty space validation message verification
      await expect(this.partnerErrorMsg).toBeVisible();
      await this.partner_Name.fill(name);
   }
   async enter_SPOC_name(page, spoc_Name) {
      await this.spoc_Name.fill('!@#$%%##');
      await expect(this.spocNameErrorMsg).toHaveText('Special characters are not allowed in SPOC\'s Name');// special characters validation message verification
      await expect(this.spocErrorMsg).toBeVisible();
      await this.spoc_Name.fill('    ');
      await expect(this.spocNameErrorMsg).toHaveText('SPOC Name can\'t be empty');// empty space validation message verification
      await expect(this.spocNameErrorMsg).toBeVisible();
      await this.spoc_Name.fill(spoc_Name);

   }
   async enter_SPOC_number(page) {
      await this.spoc_Number.fill('111');
      await expect(this.spocNumberErrorMsg).toHaveText('Phone number should be 10 digits');// special characters validation message verification
      await expect(this.spocNumberErrorMsg).toBeVisible();
      await this.spoc_Number.fill('    ');
      await expect(this.spocNumberErrorMsg).toHaveText('Phone number can\'t be empty');// empty space validation message verification
      await expect(this.spocNumberErrorMsg).toBeVisible();
      await this.spoc_Number.fill(random10DigitNumber());

   }
   async enter_SPOC_Email(page,) {

      await this.spoc_Email_Field.fill('qqwweerr');
      await expect(this.spocEmailErrorMsg).toHaveText('Invalid Email');// invalid email validation message verification
      await expect(this.spocEmailErrorMsg).toBeVisible();
      await this.spoc_Email_Field.fill('');
      await expect(this.spocEmailErrorMsg).toHaveText('Email can\'t be empty');// empty space validation message verification
      await expect(this.spocEmailErrorMsg).toBeVisible();
      await this.spoc_Email_Field.fill(randomEmail());
   }
   async add_partner_location(page, State_opt, District_opt, Taluka_opt, Village_opt) {

      await page.locator('(//p[@class="MuiTypography-root MuiTypography-body1 css-17vjrw7"])[5]').isVisible();
      expect(await page.locator('(//p[@class="MuiTypography-root MuiTypography-body1 css-17vjrw7"])[5]')).toHaveText('Location');
      await expect(this.District_dropdown).toBeVisible();
      await expect(this.District_dropdown).toBeDisabled();
      await expect(this.Taluka_dropdown).toBeVisible();
      await expect(this.Taluka_dropdown).toBeDisabled();
      await expect(this.State_dropdown).toBeVisible();
      await expect(this.State_dropdown).toBeEnabled();
      await expect(this.Village_dropdown2).toBeVisible();
      await expect(this.Village_dropdown2).toBeDisabled();
      await this.State_dropdown.click();
      await this.page.getByRole('option', { name: State_opt }).click();
      await expect(this.District_dropdown).toBeEnabled();
      await this.District_dropdown.click();
      await this.page.getByRole('option', { name: District_opt }).click();
      await expect(this.Taluka_dropdown).toBeEnabled();
      await this.Taluka_dropdown.click();
      await this.page.getByRole('option', { name: Taluka_opt }).click();
      await expect(this.Village_dropdown2).toBeEnabled();
      await this.Village_dropdown.click();
      await this.page.getByRole('option', { name: Village_opt }).click();
      await page.waitForTimeout(5000);// wait for selected village to be visible in dropdown after selecting village and before clicking on save button
      await this.save_btn.click();
      await page.locator("//button[contains(text(),'Ok')]").click();
      await this.save_btn.click();
      await this.okBtn.click();


   }

   async search_partner(page, partner_name) {
      await this.partner_button.click();//go to partner page
      await this.search_field.fill(partner_name);// enter partner name in search field
      await this.search_button.click();// click on search button
      await page.locator("//tr//td[2]").waitFor({ state: 'visible' });// wait for search result
      await expect(page.locator("//tr//td[2]")).toHaveText(partner_name);// searched partner name verification
      await this.search_field.clear();// clear search field
   }
   async partner_filters(page, state_name) {
      await this.partner_button.click();// go to partner page
      await this.filter_Button.click();// click on filter button
      await expect(page.locator("[class*='css-gxivar']")).toHaveText('Filter By');// Filters By text verification
      await this.filter_State_input.fill(state_name);// enter state name in state filter field
      await this.page.getByRole('option', { name: state_name }).click();// select state from dropdown
      await page.getByTitle('Close').click()
      await this.filter_Apply_button.click();// click on apply button
      const row = page.locator('tr', { hasText: 'Qa Automation' });//Verify that filtered partner is visible
      await expect(row).toBeVisible();
   }
   async edit_partner(page, edited_name) {

      const row = page.locator('tr', { hasText: 'Qa Automation' });//Verify that filtered partner is visible
      await expect(row).toBeVisible();
      // Click on edit button of the filtered partner
      await row.locator('svg[data-testid="EditRoundedIcon"]').click();
      await expect(page.locator('[class*="css-7vy65v"]')).toHaveText('Edit Partner');// Edit partner heading text verification
      await this.partner_Name.fill(edited_name);// Edit partner name
      await this.save_btn.click();// Click on save button


   }
   async delete_partner(page, partner_name) {

      const row = page.locator('tr', { hasText: partner_name });//Verify that filtered partner is visible
      await expect(row).toBeVisible();

      await row.locator('svg[data-testid="DeleteRoundedIcon"]').click();// Click on delete button of the filtered partner

      await expect(page.locator('//div//h2')).toHaveText('Are you sure you want to delete this partner?');// Delete confirmation popup text verification
      await page.locator('//button[contains(text(),"Yes, Delete")]').click();// Click on confirm button to delete partner

   }
   async api_add_partner(request) {
      const partnerResponse = await apiContext.post(
    'http://ai-collect-dev.wadhwaniai.org/api/services/partner/',
    {
      headers: {
  'Authorization': token,
  'Content-Type': 'application/json',
},

      data: {
        name: "API Automation Partner",
        spoc_name: "QA",
        spoc_email: `test${Date.now()}@gmail.com`,
        spoc_phone_number: "9215546512",
        group: "partner_head",
        is_active: true,
        location_type: "village",
        location_ids: [60647]
      }
    }
  );
console.log("Response Body:", await partnerResponse.text());

  expect(partnerResponse.status()).toBe(200);

  const responseJSON = await partnerResponse.json();
  console.log("Partner Response:", responseJSON);
  await expect(responseJSON).toHaveProperty('message', 'Partner has been successfully added');  
}
}
module.exports = { Partnerpage };