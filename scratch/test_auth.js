
const axios = require('axios');

async function testAuth() {
  try {
    const res = await axios.post('https://dummyjson.com/auth/login', {
      username: 'emilys',
      password: 'emilyspass',
    });
    console.log('Response:', JSON.stringify(res.data, null, 2));
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
}

testAuth();
