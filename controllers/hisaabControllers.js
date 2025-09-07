
const hisaabModel = require("../models/hisaab-model");
const userModel = require("../models/user-model");
const {v4:uuidv4} = require("uuid");

module.exports.createController = async (req, res) => {
    res.render("create",{error: req.flash("error")});
}

module.exports.createPostController = async (req, res) => {
    let { title, description, encrypted, shareable, passcode, editpermissions } = req.body
    if (!title || !description) {
        req.flash("error", "Title and Description are require")
        return res.redirect("/hisaab/create")
    }
    encrypted = encrypted === "on" ? true : false;
    shareable = shareable === "on" ? true : false;
    editpermissions = editpermissions === "on" ? true : false;

    if(encrypted){
        if(!passcode){
            req.flash("error","passcode is required");
            return res.redirect("/hisaab/create");
            
        }
    }

    let createdHisaab = await hisaabModel.create({ title, description, encrypted, shareable, passcode, editpermissions, user: req.user._id })

    let user = await userModel.findOne({ email: req.user.email })
    user.hisaab.push(createdHisaab._id)
    await user.save()
    res.redirect("/profile")

}
module.exports.hisaabController = async (req, res) => {
    let selectedHisaab = await hisaabModel.findOne({ _id: req.params.id })
    if(selectedHisaab.encrypted){
        req.flash("error","passcode needed to access the hisaab");
       return  res.render("passcode",{ selectedHisaab,error: req.flash("error")})
    }
    res.render("hisaab", { selectedHisaab , error: req.flash("error")})
}
module.exports.deleteController = async (req, res) => {
    let hisaab = await hisaabModel.findOne({_id:req.params.id,user:req.user.id})
    if(!hisaab){
        req.flash("error","hisaab not found");
        return res.redirect("/profile")
    }
    await hisaabModel.findOneAndDelete({ _id: req.params.id})
    res.redirect("/profile")
}
module.exports.editController = async (req, res) => {
    let selectedHisaab = await hisaabModel.findOne({ _id: req.params.id })
    res.render("edit", { selectedHisaab , error: req.flash("error") })
}
module.exports.editPostController = async (req,res) => {
    let {title,description,shareable,editpermissions,passcode,encrypted} = req.body;
    
    if(!title || !description ){
        req.flash("error","title and description are required");
        return res.redirect(`/hisaab/edit/${req.params.id}`);
    }

    shareable = shareable === "on" ? true : false;
    editpermissions = editpermissions === "on" ? true : false;
    encrypted = encrypted === "on" ? true : false;
    if(encrypted){
        if(!passcode){
            req.flash("error","passcode is required");
            return res.redirect(`/hisaab/edit/${req.params.id}`);
        }
    }
    let hisaab = await hisaabModel.findOneAndUpdate({_id:req.params.id},{title,description,editpermissions,encrypted,passcode,shareable});
    res.redirect("/profile");
}
module.exports.passcodeVerifyControllers = async function (req, res) {
    let {passcode} = req.body;

    let selectedHisaab = await hisaabModel.findOne({_id:req.params.id});
    if(selectedHisaab.passcode === passcode){
        req.session.verifiedHisaab = selectedHisaab;
        return res.redirect("/hisaab/view");
    }
    else{
        req.flash("error","incorrect passcode");
        return res.redirect(`/hisaab/view/${req.params.id}`);
    }
 }
 module.exports.hisaabShowControllers = async function(req,res){
    const verifiedUser = req.session.verifiedHisaab;

let selectedHisaab = await hisaabModel.findOne({_id:verifiedUser._id});


    if(!verifiedUser){
        req.flash("error","hisaab not found");
        return res.redirect("/profile");
    }

    res.render("hisaab",{selectedHisaab,error: req.flash("error")});
    req.session.verifiedHisaab = null;
 }