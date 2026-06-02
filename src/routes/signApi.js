const express = require("express");
const {
  handleRegisterController,
  handleLoginController,
} = require("../controllers/UserController");
const signAPI = express.Router();
const auth = require("../middlewares/AuthMiddleware");


signAPI.post("/register", handleRegisterController);
signAPI.post("/login", handleLoginController);

module.exports = signAPI;
