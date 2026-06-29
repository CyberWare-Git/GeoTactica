const Person = require('../models/Person')

const newPerson = async(req, res) => {
    const person = {
        name: req?.body?.name,
        nationality: req?.body?.nationality,
        location: req?.body?.location
    }

    const createPerson = await Person.create(person)

    if(createPerson){
        res.status(201).send('user created')
    } else {
        res.status(400).send('invalid data')
    }
}

const getNationProjects = async(req, res) => {
    const projects = await Project.find({nation: `${req?.body?.nation}`})

    if(projects){
        res.status(200).send(projects)
    } else {
        res.status(400).send('invalid data')
    }
}

const getAllProjects = async(req, res) => {
    const projects = await Project.find()
    
    if(projects){
        res.status(200).send(projects)
    } else {
        res.status(400).send('invalid data')
    }
}

const getProject = async(req, res) => {
    const projects = await Project.find({nation: `${req?.body?._id}`})

    if(projects){
        res.status(200).send(projects)
    } else {
        res.status(400).send('invalid data')
    }
}

module.exports = {newProject, getAllProjects, getNationProjects, getProject}