const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true
    },


    address:{

        fullName:String,

        mobile:String,

        street:String,

        city:String,

        state:String,

        pincode:String

    }


});


module.exports = mongoose.model("User", userSchema);