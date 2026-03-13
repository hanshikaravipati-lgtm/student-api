const express = require('express')
const router = express.Router()

let results = [
    {studentId:1, subject:"Math", marks:90},
    {studentId:1, subject:"Physics", marks:85},
    {studentId:2, subject:"Math", marks:75}
]

// GET results by student ID
router.get('/:studentId',(req,res)=>{
    const studentResults = results.filter(
        r => r.studentId == req.params.studentId
    )

    res.json(studentResults)
})

module.exports = router