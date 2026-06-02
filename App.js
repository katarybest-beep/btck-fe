const express = require("express");
const cors = require("cors");
const userRouterAPI = require("./src/routes/UserAPI");
const photoRouterAPI = require("./src/routes/PhotoAPI");
const signAPI = require("./src/routes/signApi");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/api/user", userRouterAPI);
app.use("/api/photo", photoRouterAPI);
app.use("/api/admin", signAPI);
module.exports = app;
