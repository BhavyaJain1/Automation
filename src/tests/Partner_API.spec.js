const { test, expect, request } = require('@playwright/test');
let token;
let apiContext;
let partnerId;
const partnerName = "API Automation Partner";
let random_mobile_no = function random10DigitNumber() {
  return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

test.beforeAll('Login-API', async () => {
  apiContext = await request.newContext();
  const response = await apiContext.get('http://ai-collect-dev.wadhwaniai.org/api/services/account/login?username=bhavya&password=bhavyaadmin%40123');
  const responseJSON = await response.json();
  token = responseJSON.token;
  console.log(responseJSON);
  if (response.status() === 200) {
    console.log("User logged in successfully. Token obtained.:", token);
  }
  else {
    console.error("Login failed. Status code:", response.status());
  }
  
});
test('API - Add Partner', async () => {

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
        spoc_phone_number: random_mobile_no(),
        group: "partner_head",
        is_active: true,
        location_type: "village",
        location_ids: [60647]
      }
    }
  );
  expect(partnerResponse.status()).toBe(200);

  const responseJSON = await partnerResponse.json();
  console.log("Partner Response:", responseJSON);
  await expect(responseJSON).toHaveProperty('message', 'Partner has been successfully added');
});
test('API - Get Partner ID', async () => {

  const response = await apiContext.get(
    `http://ai-collect-dev.wadhwaniai.org/api/services/partner/?search=${partnerName}`,
    {
      headers: {
        'Authorization': token,
        'Content-Type': 'application/json'
      }

    });

  expect(response.status()).toBe(200);

  const body = await response.json();

  const partner = body.data.find(p => p.name.toLowerCase() === partnerName.toLowerCase());
  console.log("Searching for name:", partnerName);
  expect(partner).toBeDefined();
  partnerId = partner.id;
  console.log("Fetched Partner ID:", partnerId);
});

test('API - Delete Partner', async () => {

  const response = await apiContext.delete(
    `http://ai-collect-dev.wadhwaniai.org/api/services/partner/${partnerId}`,
    {
      headers: { 'Authorization': token }
    }
  );
  const body = await response.json();
  expect(body).toHaveProperty(
    'message', 'Partner successfully deleted')
});