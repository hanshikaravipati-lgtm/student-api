const express = require('express')
const app = express()

const studentRoutes = require('./routes/students')
const resultRoutes = require('./routes/results')
const logger = require('./middleware/logger')

// built-in middleware
app.use(express.json())

// global middleware
app.use(logger)

// routes
app.use('/students', studentRoutes)
app.use('/results', resultRoutes)

// 404 handler
app.use((req,res)=>{
    res.status(404).json({
        message:"Route not found"
    })
})

// error handling middleware
app.use((err,req,res,next)=>{
    res.status(500).json({
        message:err.message
    })
})

app.listen(3000,()=>{
    console.log("Server running on port 3000")
})