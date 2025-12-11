const mongoose = require('mongoose');
const Teacher = require('./models/teacherSchema.js');
const bcrypt = require('bcrypt');
require('dotenv').config();

async function checkTeacherPassword() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to MongoDB');
        
        const teacher = await Teacher.findOne({ email: 'teacher@gmail.com' });
        if (teacher) {
            console.log('Teacher found:', teacher.name);
            console.log('Hashed password:', teacher.password);
            
            // Test different passwords
            const passwords = ['zxc', '123', 'password', 'teacher'];
            
            for (const password of passwords) {
                const isValid = await bcrypt.compare(password, teacher.password);
                console.log(`Password '${password}' is valid:`, isValid);
                if (isValid) {
                    console.log('Found correct password:', password);
                    break;
                }
            }
        } else {
            console.log('Teacher not found');
        }
        
        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

checkTeacherPassword();