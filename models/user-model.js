const mongoose = require("mongoose");



const userSchema = mongoose.Schema({
    name: {
        type:String,
        trim:true,
        
    },
    username: {
        type:String,
        trim:true,
        minLength:3,
        maxLength:20,
        required:[true,"Username is required"]
    },
    email: {
        type:String,
        trim:true,
        required:[true,"Email is required"]
    },
    password: {
        type:String,
        required:[true,"Password is required"]
    },
    profilePicture:String,
    hisaab:[{
        type:mongoose.Schema.Types.ObjectId,ref:"hisaab"
    }]
});

module.exports = mongoose.model("user", userSchema);