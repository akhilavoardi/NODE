const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 5000


app.use(cors({ origin: ['http://localhost:3000', "http://127.0.0.1:5501"] }))

app.use((req, res, next) => {
    console.log('executing middleware', req)

    res.send("Showing off my middlware powers")
    next()
})




// Db collections

const users = [
    { name: 'simha teja', id: 1, isOnlineUser: false },
    { name: 'geeta', id: 2, isOnlineUser: true },
    { name: "Pawan", id: 3, isOnlineUser: true },
    { name: 'Geeta', id: 4, isOnlineUser: false },
]


// Basic routes for get
app.get('/', (req, res) => {
    res.send('Hey congrats you created your first API')
})

// Api to get all users
app.get('/users', (req, res) => {
    res.json({ data: users })
})

// Get user by id (Route Params)
app.get('/getUserById/:id', (req, res) => {


    const id = req.params.id

    // Verify id is number
    if (!Number(id)) {
        res.json({ data: {}, message: "Pass valid id" })
    }

    const requestedUser = users.find((user) => user.id === Number(id))

    if (!requestedUser) {
        res.json({ data: {}, message: "User does not exists with given id" })
    }

    res.json({ data: requestedUser, message: 'ok' })
})


// Query params
app.get('/getUserByName', (req, res) => {
    console.log(req.query, 'request query')

    const name = req.query.name

    if (!name) {
        res.json({ data: [], message: "Pass valid name" })
    }

    const usersFilteredByName = users.filter((user) => user.name.toLocaleLowerCase() === name.toLowerCase())

    if (!usersFilteredByName.length) {
        res.json({ data: [], message: "User not found with given name" })
    }


    res.json({ data: usersFilteredByName, message: 'ok' })
})


// Convert into boolean
function convertToBoolean(string) {
    if (string === "true") {
        return true
    } else if (string === "false") {
        return false
    } else {
        return ''
    }
}

// Send user by name and isOnlineUser status
app.get('/getUserByNameAndIsOnllineUser', (req, res) => {
    const name = req.query.name
    const isOnlineUser = convertToBoolean(req.query.isOnlineUser)

    if (!name) {
        res.json({ data: [], message: "Enter valid name" })
    }

    console.log(name, typeof isOnlineUser, 'query params')

    if (typeof isOnlineUser !== 'boolean') {
        res.json({ data: [], message: "Enter valid isOnlineUser status" })
    }

    const filteredUsers = users.filter((user) => user.name.toLowerCase() === name.toLowerCase() && user.isOnlineUser === isOnlineUser)

    if (!filteredUsers.length) {
        res.json({ data: [], message: "No user found with given name and online status" })
    }

    res.json({ data: filteredUsers, message: 'ok' })

})





app.listen(PORT, () => console.log(`Server running on port ${PORT}`))

