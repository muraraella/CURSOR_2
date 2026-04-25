const express = require("express")
const App = express()
const cors = require("cors")
const connectDB = require('./config/db.js')

App.use(express.json())
App.use(cors())
connectDB()

const PORT = 4000
App.listen(PORT,()=>console.log(`your app is running on port: ${PORT}`))
