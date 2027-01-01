const User = require("../models/User");


const addAddress = async(req,res)=>{

    try{

        const user = await User.findById(req.params.id);


        user.address = req.body;


        await user.save();


        res.json({
            message:"Address saved successfully",
            address:user.address
        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



module.exports = {
    addAddress
};