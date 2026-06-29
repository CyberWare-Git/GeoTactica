const express = require('express')
const router = express.Router()
const {birth} = require('../controllers/npcController')

router.post('/birth', birth)

module.exports = router