const express = require('express')
const { newNation } = require('../controllers/NationsController')
const router = express.Router()

router.post('/create', newNation)

module.exports = router