const mongoose = require('mongoose');
const Teacher = require('./models/teacherSchema.js');
require('dotenv').config();

async function findTeacherByEmail() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to MongoDB');
        
        // Check for different email patterns
        const emails = ['tony@12', 'teacher@gmail.com'];
        
        for (const email of emails) {
            const teacher = await Teacher.findOne({ email: email });
            if (teacher) {
                console.log(`Found teacher with email '${email}':`);
                console.log('Name:', teacher.name);
                console.log('Hashed password:', teacher.password);
                
                // Test the password 'zxc'
                const bcrypt = require('bcrypt');
                const isValid = await bcrypt.compare('zxc', teacher.password);
                console.log(`Password 'zxc' is valid for '${email}':`, isValid);
            } else {
                console.log(`No teacher found with email '${email}'`);
            }
        }
        
        // List all teachers
        const allTeachers = await Teacher.find({}, 'name email');
        console.log('\nAll teachers in database:');
        allTeachers.forEach((teacher, index) => {
            console.log(`${index + 1}. ${teacher.name} - ${teacher.email}`);
        });
        
        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

findTeacherByEmail();