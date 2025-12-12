const {body} = require("express-validator");

// Address Validation

exports.addAddressValidate = [
    body("address1")
    .exists()
    .withMessage("Address is required")
    .isLength({min:1})
    .withMessage("Address can't be empty"),

    body("state")
    .exists()
    .withMessage("State is required")
    .isLength({min:1})
    .withMessage("State can't be empty"),

    body("country")
    .exists()
    .withMessage("Country  is required")
    .isLength({ min: 1 })
    .withMessage("Country can't be empty"),

    body("city")
    .exists()
    .withMessage("City  is required")
    .isLength({ min: 1 })
    .withMessage("City can't be empty"),

    body("street")
    .exists()
    .withMessage("Street  is required")
    .isLength({ min: 1 })
    .withMessage("Street can't be empty"),

    body("pincode")
    .exists()
    .withMessage("Pincode  is required")
    .isLength({ min: 1 })
    .withMessage("Pincode can't be empty"),
];