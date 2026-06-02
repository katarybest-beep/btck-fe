const express = require("express");
const cors = require("cors");
const userRouterAPI = require("./src/routes/UserAPI");
const photoRouterAPI = require("./src/routes/PhotoAPI");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/api/user", userRouterAPI);
app.use("/api/photo", photoRouterAPI);

module.exports = app;
