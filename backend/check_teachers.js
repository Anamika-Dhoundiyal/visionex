const mongoose = require('mongoose');
const Teacher = require('./models/teacherSchema.js');
const Subject = require('./models/subjectSchema.js');
const Sclass = require('./models/sclassSchema.js');
const Admin = require('./models/adminSchema.js');
require('dotenv').config();

async function checkTeachers() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to MongoDB');
        
        // Check if there are any teachers
        const teacherCount = await Teacher.countDocuments();
        console.log('Total teachers:', teacherCount);
        
        if (teacherCount > 0) {
            const teachers = await Teacher.find()
                .populate('teachSubject', 'subName sessions')
                .populate('school', 'schoolName')
                .populate('teachSclass', 'sclassName');
            
            console.log('\nFirst teacher details:');
            console.log(JSON.stringify(teachers[0], null, 2));
            
            // Check population results
            console.log('\nPopulation check:');
            console.log('teachSubject populated:', !!teachers[0].teachSubject);
            console.log('school populated:', !!teachers[0].school);
            console.log('teachSclass populated:', !!teachers[0].teachSclass);
            
            if (teachers[0].teachSubject) {
                console.log('teachSubject.subName:', teachers[0].teachSubject.subName);
            }
            if (teachers[0].school) {
                console.log('school.schoolName:', teachers[0].school.schoolName);
            }
            if (teachers[0].teachSclass) {
                console.log('teachSclass.sclassName:', teachers[0].teachSclass.sclassName);
            }
        } else {
            console.log('No teachers found in database');
        }
        
        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

checkTeachers();