const mongoose = require("mongoose");

mongoose.connect(process.env.MONGODB_URL).then(function(){
console.log("connect to mongodb")
})
 
module.export = mongoose.connect