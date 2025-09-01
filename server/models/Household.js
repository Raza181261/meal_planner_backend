const mongoose = require('mongoose');

const householdSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please enter a household name'],
        minlength: [3, 'Household name must be at least 3 characters'],
        maxlength: [30, 'Household name cannot exceed 30 characters'],
    },
    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    collaborators:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }]
    
},{timestamps: true});

module.exports = mongoose.model('Household', householdSchema);