const {test, expect, request} = require('@playwright/test');
const { start } = require('repl');
let token;
let apiContext;
let projectId;

const partnerName = "API Automation Partner";

test.beforeAll('Login-API', async () => { 
    apiContext = await request.newContext();
    const response = await apiContext.get('http://ai-collect-dev.wadhwaniai.org/api/services/account/login?username=bhavya&password=bhavyaadmin%40123');
    const responseJSON = await response.json();
    token = responseJSON.token;
    if (response.status() === 200) {
        console.log("User logged in successfully. Token obtained.:", token);
    } else {
        console.error("Login failed. Status code:", response.status());
    }
});

test('API - Add Partner', async () => 
    {   
       const start_date=new Date(Date.now() + 86400000).toISOString().split('T')[0]

       const end_date=new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0]
       const new_end_date=new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0]

    const partnerResponse = await apiContext.post('http://ai-collect-dev.wadhwaniai.org/api/services/project/',
{
  headers: {
    'Authorization': token,
    'Content-Type': 'application/json',
  },
  data: {
    created_by: "1",
    end_date: end_date,
    name: "API Project",
    partner: 167,
    start_date:start_date
  }
})
   // expect(partnerResponse.status()).toBe(200);

    const responseJSON = await partnerResponse.json();
    console.log("Partner Response:",partnerResponse.text());
    
});
test('API - Get Project ID', async () => {
    const response = await apiContext.get(`http://ai-collect-dev.wadhwaniai.org/api/services/project/?search=&offset=0&limit=10&sort_key=created_at&sort_by=desc`, 
        {
        headers: { 
            'Authorization': token,
            'Content-Type': 'application/json'
        }
        });
    expect(response.status()).toBe(200);
        
    const responseJSON = await response.json();
    const project = responseJSON.data.find(p => p.name.toLowerCase() === "API Project".toLowerCase());
      console.log("Searching for name:", "API Project");
      expect(project).toBeDefined();
      projectId = project.id;
      console.log("Fetched Project ID:", projectId);
    });
     
    test('API - Update Project', async () => {
          const start_date=new Date(Date.now() + 86400000).toISOString().split('T')[0]
          const end_date=new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0]
          const new_end_date=new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0]
          const response = await apiContext.put(`http://ai-collect-dev.wadhwaniai.org/api/services/project/${projectId}`,
        {
            headers: {
                'Authorization': token,
                'Content-Type': 'application/json'
            },
            data: {
                name: "API Project Updated",
                partner: 167,
                start_date: start_date,
                end_date: new_end_date
            }
        });
      //  console.log("Update Response:", response.text());
        expect(response.status()).toBe(200);
        const responseJSON = await response.json();
        console.log("Update Response:", responseJSON);
        await expect(responseJSON).toHaveProperty('message', 'Project updated successfully');
        console.log("Project updated successfully with Project ID:", projectId);
    });

    test('API - Delete Project', async () => {
        const response = await apiContext.delete(`http://ai-collect-dev.wadhwaniai.org/api/services/project/${projectId}`,
        {
            headers: {
                'Authorization': token,
                'Content-Type': 'application/json'
            }
        });
        console.log("Partner Response:",response.text());
        expect(response.status()).toBe(200);
        const responseJSON = await response.json();
        console.log("Delete Response:", responseJSON);
        await expect(responseJSON).toHaveProperty('message', 'Project deleted successfully');
        console.log("Project deleted successfully with Project ID:", projectId);
        expect(responseJSON).toHaveProperty('message', 'Project deleted successfully')
     });