const express = require("express");
const cors = require("cors");
const db = require("./model")
const errorMiddleware = require("./middleware/error.middleware");
const jwt = require("jsonwebtoken");

const app = express();
const axios = require("axios");

app.use(express.json());

app.use(cors());


app.use("/api/user", require("./routes/user/user.route"));
app.use("/api/address",require("./routes/user/address/address.route"));

app.use("/api/adminUser",require("./routes/admin/admin.route"));


app.use(errorMiddleware);

db.mongoose
  .connect(db.url)
  .then(() => {
    console.log("Connected to the database!");
  })
  .catch((err) => {
    console.log("Cannot connect to the database!", err);
    process.exit();
  });

const port = Number(process.env.PORT || 8080);

app.listen(port, () => console.log(`Server running on port ${port}!`));
module.exports = app;
