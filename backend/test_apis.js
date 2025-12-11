const axios = require('axios');

async function testAPIs() {
    try {
        // Test the subject details API
        console.log('Testing Subject API...');
        const subjectResponse = await axios.get('http://localhost:5001/Subject/6929c6dfd95bbc896953bba5');
        console.log('Subject details:', JSON.stringify(subjectResponse.data, null, 2));
        
        // Test the class students API
        console.log('\nTesting Class Students API...');
        const classResponse = await axios.get('http://localhost:5001/Sclass/Students/6929c687d95bbc896953bb8c');
        console.log('Class students:', JSON.stringify(classResponse.data, null, 2));
        
    } catch (error) {
        console.error('API Error:', error.response?.data || error.message);
    }
}

testAPIs();