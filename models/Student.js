
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    rollNo: {
        type: String,
        required: true,
        unique: true
    },
    subject:String,
    marks: Number,
    grade: String

});

module.exports = mongoose.model('Student', studentSchema);