const express = require("express");

const router = express.Router();
const awaitHandler = require("../../../middleware/awaitHandler.middleware");
const auth = require("../../../middleware/auth.middleware");
const addressController = require("../../../controller/address/address.controller")
const addAddressValidate = require("../../../middleware/validator/user/address.validate")

router.post("/add-address",auth(),
    addAddressValidate.addAddressValidate,
    awaitHandler(addressController.CreateAddress)
);

router.get("/get-address",auth(),
    awaitHandler(addressController.GetAddress)
);

router.post("/set-pagination",auth(),
    awaitHandler(addressController.SetPagination)
);

module.exports = router;