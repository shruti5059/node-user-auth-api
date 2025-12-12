const express = require("express");
const router = express.Router();
const adminController = require("../../controller/admin/admin.controller");
const awaitHandler = require("../../middleware/awaitHandler.middleware");

router.post("/add-user", 
    awaitHandler(adminController.AddUserByAdmin));

router.post("/sign-in", 
    awaitHandler(adminController.SignIn));

router.post("/update-status", 
    awaitHandler(adminController.UpdateUserStatus));

router.get("/get-user",
    awaitHandler(adminController.GetUsers));
module.exports = router;
