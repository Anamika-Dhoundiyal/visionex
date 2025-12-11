const mongoose = require('mongoose');
const Teacher = require('./models/teacherSchema.js');
const bcrypt = require('bcrypt');
require('dotenv').config();

async function testTeacherPasswords() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to MongoDB');
        
        // Test the first teacher
        const teacher = await Teacher.findOne({ email: 'teacher@gmail.com' });
        if (teacher) {
            console.log('Testing teacher:', teacher.name, '-', teacher.email);
            
            // Test common passwords
            const passwords = ['zxc', '123', 'password', 'teacher', '123456', 'abc123'];
            
            for (const password of passwords) {
                const isValid = await bcrypt.compare(password, teacher.password);
                console.log(`Password '${password}' is valid:`, isValid);
                if (isValid) {
                    console.log('Found working password:', password);
                    break;
                }
            }
        }
        
        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

testTeacherPasswords();