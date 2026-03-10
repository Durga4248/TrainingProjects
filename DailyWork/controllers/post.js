const postschema = require('../model/post');

exports.getpost = (req, res) => {
    /* res.json({
        Training:[
            {'subject':'nodejs'},
            {'subject':'core java'}
        ]
    }) */
    res.send("getting data from api..")
}

exports.createpost = (req, res) => {
    //console.log('Creating Post: ', req.body)
    /* const post= new postschema(req.body)
    console.log('Creating Post: ', req.body)
    post.save((err, result) => {
        if (err) {
            return res.status(500).send('error occured')
            
        }
        res.status(200).json({ post: result })
    }) */
    res.status = 200
    res.success = true
    res['body'] = { post: req.body }
    return res

}