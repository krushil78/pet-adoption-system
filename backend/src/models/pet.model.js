const mongoose  = require('mongoose');

const petSchema = new mongoose.Schema(
    {
        name: {
            type: String, 
            required: [true, 'Name is required'],
            trim: true
        },
        gender:{
            type: String,
            enum: ['male', 'female', 'unknown'],
            default: 'unknown'
        },
        species: {
            type: String,
            required: true,
            trim: true
        },
        breed: {
            type: String,
            trim: true
        },
        age: {  
            type: Number,
            required: true,
            min: 0  
        },
        description: {
            type: String,
            default: ''

        },
        imageUrl: {
            type: String,
            default: ''
        },
        status: {
            type: String,
            enum: ['available', 'adopted'],
            default: 'available'    

        }
    },
    {
        timestamps: true
    }
);

// Indexes for performance
petSchema.index({ name: 1 });
petSchema.index({ gender: 1 });
petSchema.index({ species: 1 });
petSchema.index({ breed: 1 });
petSchema.index({ status: 1 });

module.exports = mongoose.model('Pet', petSchema);