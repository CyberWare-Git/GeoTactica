const express = require('express')
const router = express.Router()
const {newRegion, getRegion, updateRegion} = require('../controllers/regionsController')

//post routes
router.post('/newRegion', newRegion)
router.post('/update', updateRegion)

//get routes
router.get('/get', getRegion)

module.exports = router