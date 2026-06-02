const express = require("express");
const {
  getUserListController,
  getUserByIdController,
  handleRegisterController,
  handleLoginController,
} = require("../controllers/UserController");
const userRouterAPI = express.Router();
const auth = require("../middlewares/AuthMiddleware");

userRouterAPI.get("/list", auth, getUserListController);
userRouterAPI.get("/:id", auth, getUserByIdController);
userRouterAPI.post("/register", handleRegisterController);
userRouterAPI.post("/login", handleLoginController);
// userRouterAPI.post("/logout", handleLogoutController);

module.exports = userRouterAPI;
