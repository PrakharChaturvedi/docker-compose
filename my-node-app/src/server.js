const express = require('express')

const app = express()
const port = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV;

app.get('/', (req, res) => {
    return res.send('Hello World! +' ,{NODE_ENV});
})


app.listen(port, () => console.log(`Example app listening on port ${port}!`))