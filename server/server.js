require('dotenv').config()
const express = require("express")
const cors = require("cors")
const corsOptions = require('./config/corsOptions')
const axios = require('axios')
const mongoose = require('mongoose')
const connectDB = require('./config/DBConn')
const port = 3000

const {logger} = require('./middleware/logEvents')
const errorHandler = require('./middleware/errorHandler')

connectDB()

//establish express app and dependancies
const app = express()

//use request logger middleware
app.use(logger)

//use cors
app.use(cors(corsOptions));

//express middleware
app.use(express.json())
app.use(express.urlencoded({extended : false}))

//errorhandler middleware
app.use(errorHandler)

//routes
app.use('/npc', require('./routes/npc'))
app.use('/projects', require('./routes/projects'))
app.use('/regions', require('./routes/regions.js'))
app.use('/nations', require('./routes/nations'))

mongoose.connection.once('open', () => {
  console.log('Connected to MongoDB')
  app.listen(port, () => {
    console.log("App listening on port 3000")
  })
})

mongoose.connection.on('error', err => {
  console.log(err)
  logEvents(`${err.no}: ${err.code}\t${err.syscall}\t${err.hostname}`, 'mongoErrLog.log')
})