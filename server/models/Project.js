const mongoose = require('mongoose')
const { v4: uuidv4 } = require('uuid')

const projectSchema = new mongoose.Schema(
    {
        _id: {
            type: String,
            require: true,
            default: uuidv4
        },

        type: {
            type: String,
            require: true
        },

        progress: {
            type: Number,
            default: 0
        },

        work: {
            type: Number,
            require: true
        },

        nation: {
            type: Number,
            require: true
        },

        region: {
            type: Number,
            require: true
        },

        task: {
            type: Number,
            require: true
        }
    }
)

module.exports = mongoose.model('Project', projectSchema)