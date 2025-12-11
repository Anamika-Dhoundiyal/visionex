const axios = require('axios');

async function testTeacherLogin() {
    try {
        // Test with the correct password
        const response = await axios.post('http://localhost:5001/TeacherLogin', {
            email: 'teacher@gmail.com',
            password: '123456'
        });
        
        console.log('Teacher login response:');
        console.log(JSON.stringify(response.data, null, 2));
        
        // Check if the populated data is present
        const teacher = response.data;
        console.log('\nPopulation check:');
        console.log('teachSubject exists:', !!teacher.teachSubject);
        console.log('school exists:', !!teacher.school);
        console.log('teachSclass exists:', !!teacher.teachSclass);
        
        if (teacher.teachSubject) {
            console.log('teachSubject.subName:', teacher.teachSubject.subName);
            console.log('teachSubject._id:', teacher.teachSubject._id);
        }
        if (teacher.school) {
            console.log('school.schoolName:', teacher.school.schoolName);
            console.log('school._id:', teacher.school._id);
        }
        if (teacher.teachSclass) {
            console.log('teachSclass.sclassName:', teacher.teachSclass.sclassName);
            console.log('teachSclass._id:', teacher.teachSclass._id);
        }
        
    } catch (error) {
        console.error('Login error:', error.response?.data || error.message);
    }
}

testTeacherLogin();