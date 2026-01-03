const axios = require('axios');

const API_URL = 'http://localhost:3000/auth';

async function testAuth() {
    const email = `test${Date.now()}@example.com`;
    const password = 'password123';
    const name = 'Test User';

    console.log(`Testing with email: ${email}`);

    try {
        // 1. Signup
        console.log('1. Attempting Signup...');
        const signupRes = await axios.post(`${API_URL}/signup`, { name, email, password });
        console.log('Signup Success:', signupRes.data);

        // 2. Login
        console.log('2. Attempting Login...');
        const loginRes = await axios.post(`${API_URL}/login`, { email, password });
        console.log('Login Success:', loginRes.data);

    } catch (error) {
        if (error.response) {
            console.error('Request failed with status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
}

testAuth();
