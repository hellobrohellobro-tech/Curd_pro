const mongoose = require("mongoose")

mongoose.connect("mongodb://127.0.0.1:27017/UserData")
.then(()=>{
    console.log("Database connected successfully")
})
.catch((err)=>{
    console.log("Database connection failed", err)
})

const user_schema = new mongoose.Schema({
    name:String,
    email:String,
    image:String
})

module.exports = mongoose.model("user", user_schema)