const express = require('express')
const  router = express.Router()
const messageController = require('../controller/messageController')

router.get('/', (req, res) => { 
    res.render('form', { title : 'Create Message ', style:"another.css"})})
router.post('/', messageController.createMessages)



module.exports = router