const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description:{
        type: String
    },
    date:{
        type: Date,
        required:true
    },
    status:{
        type: String,
        enum: ['upcoming', 'completed'],
        default: 'upcoming'
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
    }, {timestamps : true});

module.exports = mongoose.model('Event', eventSchema);