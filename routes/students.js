const express = require('express')
const router = express.Router()

let students = []

// GET all students
router.get('/',(req,res)=>{
    res.json(students)
})

// POST new student
router.post('/',(req,res)=>{
    const {name,age} = req.body

    if(!name || !age){
        return res.status(400).json({
            message:"Name and age required"
        })
    }

    const student = {
        id: students.length + 1,
        name,
        age
    }

    students.push(student)

    res.status(201).json(student)
})

// GET student by ID
router.get('/:id',(req,res)=>{
    const student = students.find(s => s.id == req.params.id)

    if(!student){
        return res.status(404).json({
            message:"Student not found"
        })
    }

    res.json(student)
})

module.exports = router