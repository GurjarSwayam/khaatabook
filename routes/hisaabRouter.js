const express = require("express")
const router = express.Router()
const { createController, createPostController, hisaabController, deleteController, editController, editPostController, hisaabShowControllers, passcodeVerifyControllers } = require("../controllers/hisaabControllers")
const { IsLoggedIn } = require("../middlewares/middlewares")


router.get("/create", IsLoggedIn, createController)
router.get("/view/:id", IsLoggedIn, hisaabController)
router.get("/delete/:id", IsLoggedIn, deleteController)
router.get("/edit/:id", IsLoggedIn, editController)
router.get("/view",IsLoggedIn,hisaabShowControllers)

router.post("/create", IsLoggedIn, createPostController)
router.post("/edit/:id", IsLoggedIn, editPostController)
router.post("/:id/verify",IsLoggedIn,passcodeVerifyControllers)
module.exports = router