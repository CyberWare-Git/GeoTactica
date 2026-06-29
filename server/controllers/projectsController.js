const Project = require('../models/Project')

const newProject = async(req, res) => {
    const project = {
        type: req?.body?.type,
        work: req?.body?.work,
        region: req?.body?.region,
        task: req?.body?.task
    }

    const createProject = await Project.create(project)

    if(createProject){
        res.status(201).send('project created')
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