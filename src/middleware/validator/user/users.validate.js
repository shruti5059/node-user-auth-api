const { body } = require("express-validator");

/* ===================== SIGN UP ===================== */
exports.signUp = [
  // Name
  body("name")
    .exists().withMessage("name is required")
    .isString().withMessage("name must be a string")
    .notEmpty().withMessage("name cannot be empty"),

  // Age
  body("age")
    .optional()
    .isInt({ min: 1 }).withMessage("age must be a valid number"),

  // Mobile
  body("mobile")
    .exists().withMessage("mobile is required")
    .isNumeric().withMessage("mobile must be numeric")
    .isLength({ min: 10, max: 10 })
    .withMessage("mobile must be 10 digits"),

  // Password
  body("password")
    .exists().withMessage("password is required")
    .isLength({ min: 6 })
    .withMessage("password must be at least 6 characters long"),

  // Gender
  body("gender")
    .exists().withMessage("gender is required")
    .isIn(["male", "female", "other"])
    .withMessage("gender must be male, female or other"),

    body("email")
    .exists().withMessage("email is required")
    .notEmpty().withMessage("email cannot be empty")
    .isEmail().withMessage("please enter a valid email"),
];

/* ===================== SIGN IN ===================== */
exports.signIn = [
  body("email")
    .exists().withMessage("email is required")
    .notEmpty().withMessage("email cannot be empty")
    .isEmail().withMessage("please enter a valid email"),

  body("password")
    .exists().withMessage("password is required")
    .notEmpty().withMessage("password cannot be empty"),
];
