const express = require('express')
const app = express()
const port = 3000

app.use(express.json())
app.get('/', (req, res) => {
    res.send('Hi')
})

app.post('/calc', (req, res) => {
    res.send(`Result: ${req.body.numa + req.body.numb}`)
})

// app.listen(port, () => {
    // console.log(`Example app listening on port ${port}`)
// })
