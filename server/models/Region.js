const mongoose = require('mongoose')

const regionSchema = new mongoose.Schema(
    {
        _id: {
            type: Number,
            require: true
        },

        name: {
            type: String,
            require: true
        },

        location: {
            type: [Number],
            require: true
        },

        buildings: {
            type: [{
                buildingType: String,
                buildingLevel: Number
            }],
            required: true
        }
    }, {}
)

module.exports = mongoose.model('Region', regionSchema)