const httpException = require("../utils/httpExeption.utils");
const jwt = require("jsonwebtoken");
const db = require("../model");

var auth = () => {
  return async (req, res, next) => {
    try {
      var authHeader = req.headers.authorization;
      var bearer = "Bearer ";

      if (!authHeader || !authHeader.startsWith(bearer)) {
        throw new httpException(401, "Access denied. No credential sent!");
      }

      const token = authHeader.replace(bearer, "");
      const secretKey = process.env.JWT_SECRET || "";

      var decode = jwt.verify(token,secretKey);
      
      // console.log("JWT DECODE ===>", decode);

      var user = await db.user.findById(decode.userId);

      // console.log("user id...", user);

      if (!user) {
        throw new httpException(401, "Authentication failed !!");
      }

      req.user = user;
      next();
    } catch (e) {
      e.status = 401;
      next(e);
    }
  };
};

module.exports = auth;
