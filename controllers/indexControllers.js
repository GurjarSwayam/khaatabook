const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const cookieParser = require("cookie-parser")

const userModel = require("../models/user-model")
const hisaabModel = require("../models/hisaab-model")
const { IsLoggedIn } = require("../middlewares/middlewares")


module.exports.loginController = (req, res) => {
    res.render("index", { IsLoggedIn: false, error: req.flash("error") })
}
module.exports.registerController = (req, res) => {
    res.render("register", { IsLoggedIn: false, error: req.flash("error") })
}
module.exports.registerPostController = async (req, res) => {

    try {

        let { username, email, name, password } = req.body
        console.log(req.body);
        
        let user = await userModel.findOne({ email })
        if (user) {
            req.flash("error", "You already have an account.")
            return res.redirect("/login")
        }
        let salt = await bcrypt.genSalt(10)
        let hashed = await bcrypt.hash(password, salt)
        user = await userModel.create({
            email, username, name, password: hashed,
        })
        let token = jwt.sign({ email: user.email, id: user._id }, process.env.SECRET_KEY);
        res.cookie("token", token);
        res.redirect("/profile");
    }
    catch (err) {
        req.flash("error", "All credentials are required")
        res.redirect("/register")
    }
}
module.exports.loginPostController = async (req, res) => {
    try {
        let { password, email } = req.body
        let user = await userModel.findOne({ email })
        if (!user) {
            req.flash('error', 'Please create an account first.');
            return res.redirect("/register")
        }
        let result = await bcrypt.compare(password, user.password)
        if (!result) {
            req.flash('error', 'Invalid credentials, please try again.');
            return res.redirect("/login");
        }
        
        let token = jwt.sign({ email: user.email, id: user._id }, process.env.SECRET_KEY);
        res.cookie("token", token);
        res.redirect("/profile");
    }
    catch (err) {
        req.flash('error', 'Something went wrong.');
        res.redirect("/login")
    }
}
module.exports.profileController = async (req, res) => {
    let byDate = Number(req.query.byDate)
    let { startDate, endDate } = req.query;

    byDate = byDate ? byDate : -1
    startDate = startDate ? startDate : new Date("1970-01-01")
    endDate = endDate ? endDate : new Date()
     
    let user = await userModel.findOne({ email: req.user.email}).populate({
        path: "hisaab",
        match: { createdAt: { $gte: startDate, $lte: endDate } },
        options: { sort: { createdAt: byDate } }
    })
    res.render("profile",{user})
}
module.exports.loggedOutController = (req, res) => {
    res.clearCookie("token");
    res.redirect("/login")
}