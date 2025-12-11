const axios = require('axios');

async function testTeacherFlow() {
    try {
        // Step 1: Login as teacher
        console.log('Step 1: Teacher Login');
        const loginResponse = await axios.post('http://localhost:5001/TeacherLogin', {
            email: 'teacher@gmail.com',
            password: '123456'
        });
        
        const teacher = loginResponse.data;
        console.log('Teacher logged in successfully:', teacher.name);
        console.log('Teacher subject:', teacher.teachSubject?.subName);
        console.log('Teacher class:', teacher.teachSclass?.sclassName);
        
        // Step 2: Get subject details (like the frontend does)
        console.log('\nStep 2: Get Subject Details');
        const subjectResponse = await axios.get(`http://localhost:5001/Subject/${teacher.teachSubject._id}`);
        const subjectDetails = subjectResponse.data;
        console.log('Subject sessions:', subjectDetails.sessions);
        
        // Step 3: Get class students (like the frontend does)
        console.log('\nStep 3: Get Class Students');
        const studentsResponse = await axios.get(`http://localhost:5001/Sclass/Students/${teacher.teachSclass._id}`);
        const students = studentsResponse.data;
        console.log('Number of students:', students.length);
        
        console.log('\n✅ All APIs working correctly!');
        console.log('The issue must be in the frontend display logic.');
        
    } catch (error) {
        console.error('Error in teacher flow:', error.response?.data || error.message);
    }
}

testTeacherFlow();