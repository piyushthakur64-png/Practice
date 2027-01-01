import {test,expect} from '@playwright/test';

const baseURL = 'https://jsonplaceholder.typicode.com';


test('API', async ({request}) => {

    const response = await request.get(`${baseURL}/posts`);
    expect(response.status()).toBe(200);
    
    const responseBody = await response.json();
    expect(Array.isArray(responseBody)).toBe(true);
    expect(responseBody[0]).toHaveProperty('userId');
    expect(responseBody[0]).toHaveProperty('id');
    expect(responseBody[4]).toHaveProperty('title');
    expect(responseBody[4]).toHaveProperty('id', 5);
    console.log('Response Body:', responseBody[0], responseBody[4]);

})