const mongoose = require('mongoose')
const nanoid = require('nanoid')
const Nation = require('./Nation')

const currencies = new Map()
const nations = await Nation.find()

for(const nation in nations){
    currencies.set(nation._id, 0)
}

const personSchema = new mongoose.Schema(
    {
        _id: {
            type : String,
            require: true,
            default: nanoid(9)
        },

        name: {
            type: String,
            require: true
        },

        age: {
            type: Number,
            default: 0
        },

        nationality: {
            type: Number,
            require: true
        },

        location: {
            type: Number,
            require: true
        },

        gold: {
            type: Number,
            default: 0
        },

        currency: {
            type: Map,
            of: Number,
            default: currencies
        },

        level: {
            type: Number,
            default: 0
        },

        experience: {
            type: Number,
            default: 0
        },

        militaryRank: {
            type: Number,
            default: 0
        },

        militaryExperience: {
            type: Number,
            default: 0
        },

        builderRank: {
            type: Number,
            default: 0
        },

        builderExperience: {
            type: Number,
            default: 0
        },

        educationLevel: {
            type: Number,
            default: 0
        },

        educationExperience: {
            type: Number,
            default: 0
        },

        isNPC: {
            type: Boolean,
            default: false
        }
    }
)

module.exports = mongoose.model('Person', personSchema)