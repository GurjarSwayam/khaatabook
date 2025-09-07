const express = require("express")
const router = express.Router()
const {
    loginController,
    registerController,
    profileController,
    loggedOutController,
    registerPostController,
    loginPostController    
} = require("../controllers/indexControllers")
const { IsLoggedIn, redirectToProfile } = require("../middlewares/middlewares")

router.get("/login",redirectToProfile,loginController)
router.get("/register",redirectToProfile,registerController)
router.get("/profile",IsLoggedIn,profileController)
router.get("/logout",loggedOutController)

router.post("/register",registerPostController)
router.post("/login",loginPostController)


module.exports = router