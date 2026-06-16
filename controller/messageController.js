const messages = require('../model/messageModel')

exports.getMessages = (req, res) => { 
    res.render('index', { title : 'Mini Message Board', messages: messages, style:"style.css"})
}


exports.createMessages = (req,res)=>{

    const today = new Date();
    const weekday = today.toLocaleDateString('en-US', { weekday: 'short' });
    const month   = today.toLocaleDateString('en-US', { month: 'short' });
    const year    = today.toLocaleDateString('en-US', { year: 'numeric' });
    const formattedDate = `${weekday} ${month} ${year}`; // Produces "Tue Jun 2026"

    const newMessage = {
        text : req.body.message,
        user : req.body.name,
        added :  formattedDate 
    }

    messages.push(newMessage)
    res.redirect('/')
}
