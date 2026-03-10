const express = require('express')
const app = express()
// bring in Routes
const postRoutes = require('./routes/post')
const morgan = require('morgan')
const bodyParser = require('body-parser')
const expressValidator = require('express-validator')
const postContorller = require('./controllers/post')

exports.process = async (events) => {
    if (events.ping)
        return true;

    let response = { success: false, status: 500 }  // success: true, status: 200/201

    if (!events.body || !events.body.Subject)
        return response;


    app.use(bodyParser.json())
    app.use(expressValidator())
    //Now use a middle ware
    app.use('/', postRoutes)


    const port = 1000
    app.listen(port, () => {
        console.log(`A Node JS API is listening on Port ${port}`)
    })

    //response.success = true
    //response.status = 200
    response = postContorller.createPost(events, response)

    return response
}
