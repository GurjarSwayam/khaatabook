const jwt = require("jsonwebtoken")
const userModel = require("../models/user-model")

module.exports.IsLoggedIn = async (req, res, next) => {

   try {
      let {token} = req.cookies
      if (token) {
         let decoded = jwt.verify(token, process.env.SECRET_KEY);
         console.log(decoded)
         let user = await userModel.findOne({ email: decoded.email }).select("-password")
         req.user = user;
         next();
      }
      else {
         res.redirect("/login")
      }
   }
   catch (err) {
      res.send(err)
   }
}

module.exports.redirectToProfile = async (req, res, next) => {
   try {
      let { token } = req.cookies;
      if (token) {
         let decoded = jwt.verify(token, process.env.SECRET_KEY);
         let user = await userModel.findOne({ email: decoded.email })
         req.user = user;      
         res.redirect("/profile",{user});
      } else {
         return next();
      }
   } catch (err) {
      console.error(err);
      res.redirect("/login");
   }
};



























