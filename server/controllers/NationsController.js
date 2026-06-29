const Nation = require('../models/Nation')

const newNation = async(req, res) => {
    const nation = {
        _id : req?.body?.name,
        regions : []
    }

    const createNation = await Nation.create(nation)

    if(createNation){
        res.status(201).send('nation created')
    } else {
        res.status(400).send('invalid data')
    }
}

module.exports = {newNation}