const express = require('express')
const router = express.Router();
const messageController = require('../controller/messageController')
const message = messageController.getMessages

router.get('/', messageController.getMessages)

module.exports =  router 