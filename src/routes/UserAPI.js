const express = require("express");
const {
  getUserListController,
  getUserByIdController,
} = require("../controllers/UserController");
const userRouterAPI = express.Router();
const auth = require("../middlewares/AuthMiddleware");

userRouterAPI.get("/list", auth, getUserListController);
userRouterAPI.get("/:id", auth, getUserByIdController);

module.exports = userRouterAPI;
