const mongoose = require("mongoose");   
const dbConfig = require("../config/db.config");

const db = {};

db.mongoose=mongoose;
db.url = dbConfig.url;

//login register
db.user = require("./user.model.js")(mongoose);

// adminUser
db.adminUser = require("./admin.user.model.js")(mongoose);

//adddress
db.address = require("./address.model.js")(mongoose);

module.exports = db;