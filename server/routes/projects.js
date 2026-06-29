const express = require('express')
const { newProject, getAllProjects, getNationProjects, getProject } = require('../controllers/projectsController')
const router = express.Router()

router.post('/create', newProject)
router.get('/', getProject)
router.get('/all', getAllProjects)
router.get('/nation', getNationProjects)

module.exports = router