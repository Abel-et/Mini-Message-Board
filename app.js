// app.js
const express = require('express')
const app = express()
const path = require('path')
const PORT = 5000

// Add this line to unlock the public folder:
app.use(express.static(path.join(__dirname, 'public')))

app.use(express.urlencoded({ extended: true })); 

app.set("views", path.join(__dirname, 'view'))
app.set('view engine', 'ejs')

const indexRouter = require('./router/indexRouter')
app.use('/', indexRouter)

const newRouter = require('./router/newRouter')
app.use('/new', newRouter)

app.listen(PORT, () => console.log('server is running .........'))
