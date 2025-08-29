const express = require("express")
const path = require("path")
const mongoose = require("./modules/db.js")
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')));
app.set("view engine", "ejs")

app.get("/", function (req, res) {
    res.render("index")
})
app.get("/read", async function (req, res) {
    const users = await mongoose.find({})
    res.render("readUser", { users: users })
})
app.post("/createuser", async function (req, res) {
    const { name, email, image } = req.body;
    const create_user = await mongoose.create({
        name, email, image
    })
    // console.log(name,email,image)
    res.redirect("/read")
})

app.get("/edit/:userid", async function (req, res) {
    const { userid } = req.params
    const userdata = await mongoose.findOne({ _id: userid })
    // console.log(userdata)
    res.render("editUser", { userdata: userdata })
})
app.post("/edited/:userid", async function (req, res) {
    const { userid } = req.params
    const { name, email, image } = req.body
    const updated_user = await mongoose.findOneAndUpdate({ _id: userid }, { name, email, image }, { new: true })
    // console.log(updated_user)
    res.redirect("/read")
})
app.get("/delete/:userid", async function (req, res) {
    const { userid } = req.params
    const deleted_user = await mongoose.findOneAndDelete({ _id: userid })
    // console.log(deleted_user)
    res.redirect("/read")
})
app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
})