const Region = require('../models/Region')

const newRegion = async(req, res) => {
    const region = {
        _id: req?.body?._id,
        name: req?.body?.name,
        location: req?.body?.location,
        buildings: req?.body?.buildings
    }

    const createRegion = await Region.create(region)

    if(createRegion){
        res.status(201).send('region created')
    } else {
        res.status(400).send('invalid data')
    }
}

const getRegion = async(req, res) => {
    const region = await Region.findById(req?.body?.id)

    if(region){
        res.status(200).send(region)
    } else {
        res.status(400).send('invalid data')
    }
}

const updateRegion = async(req, res) => {
    const query = req?.body?.query
    const updateRegion = Region.updateOne({_id: req?.body?.id}, {$set: query})

    if(updateRegion){
        res.status(200).send('region updated')
    } else {
        res.status(400).send('invalid data')
    }
}

module.exports = {newRegion, getRegion, updateRegion}