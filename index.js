const express = require('express')
const app = express()
const port = 3000
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hi')
})

app.post('/calc', (req, res) => {
    console.log(req.body);
    const numa = Number(req.body.numa)
    const numb = Number(req.body.numb)
    res.json({ result: numa + numb })
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
