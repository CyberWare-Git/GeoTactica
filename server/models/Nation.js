const mongoose = require('mongoose')

const nationSchema = new mongoose.Schema(
    {
        _id: {
            type : String,
            require: true
        },

        regions: {
            type : [Number],
            require : true
        }
    }, { _id : false, collection: 'nations', autoCreate: false}
)

module.exports = mongoose.model('Nation', nationSchema)