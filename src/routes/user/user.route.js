const express = require("express");
const userValidator = require("../../middleware/validator/user/users.validate")
const awaitHandlerFactory = require("../../middleware/awaitHandler.middleware");
const userController = require("../../controller/user/use.controller");
const router = express.Router();
const auth = require("../../middleware/auth.middleware");
const awaitHandler = require("../../middleware/awaitHandler.middleware");
router.post(
  "/sign-up",
  userValidator.signUp,
  awaitHandlerFactory(userController.SignUp)
);

router.post(
  "/sign-in",
  userValidator.signIn,
  awaitHandlerFactory(userController.SignIn)
);

router.get(
  "/get-profile",
  auth(),
  awaitHandler(userController.GetProfile)
);

module.exports = router;