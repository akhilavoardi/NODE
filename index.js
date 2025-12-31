const express = require('express')


const app = express()
const PORT = 4000


// Imagine this is our collection
const students = [
    { id: 1, name: 'Nithish', phoneNumber: 7780711494 },
    { id: 2, name: 'Khaaja', phoneNumber: 9494260787 }
]


// Middleware
app.use((req, res, next) => {
    console.log('executing middleware')

    res.success = (statusCode, message, data = null) => {
        res.status(statusCode).json({
            success: true,
            message: message,
            data: { data }
        })
    }

    res.err = (statusCode, message, data = null) => {
        res.status(statusCode).json({
            success: false,
            message: message,
            data: null
        })
    }

    next()
})

// Get all students 
app.get('/students', (req, res, next) => {

    try {
        // Imagining getting data from database
        const dataFromDatabase = []

        // Request was successfull but records are empty
        if (!dataFromDatabase.length) {
            console.log('coming inside if condition')
            next({ statusCode: 204, message: 'No data found' })
            return
        }

        console.log('executing after if condtino')

        res.success(201, 'ok', students)

    } catch (err) {
        next({ statusCode: 500, message: 'Failed to fetch students' })
    }


})

// Get single student
app.get('/student/:id', (req, res, next) => {
    const id = req.params.id
    if (!Number(id)) {
        next({ statusCode: 400, message: 'Syntax error : Send id in correct format' })
        return
    }

    try {
        const student = students.find((student) => student.id === Number(id))
        if (!student) {
            next({ statusCode: 404, message: 'Student not found' })
            return
        }
        res.success(200, 'ok', student)
    } catch (err) {
        next({ statusCode: 500, message: err.message })
    }


    res.success(200, 'ok', student)

    // res.json({ message: 'ok', student })
})


// Error middleware
app.use((err, req, res, next) => {
    console.log(err, 'error in error middlware')
    res.err(err.statusCode || 500, err.message || 'Internal Server Error')
})


app.listen(PORT, () => console.log(`Server running on port ${PORT}`))