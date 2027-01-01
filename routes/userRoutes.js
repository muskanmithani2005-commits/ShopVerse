const express = require("express");

const router = express.Router();

const {
    addAddress
}=require("../controllers/userController");


router.put("/address/:id", addAddress);


module.exports = router;