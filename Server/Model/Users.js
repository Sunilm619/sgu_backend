const mongoose = require('mongoose');


const Users = new mongoose.Schema({
    firstname: String,
    lastname: String,
    email: String,
    password: String
})

const userdetails = mongoose.model('userdetails', Users)
module.exports = { userdetails }