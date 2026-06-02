const express = require("express");
const {
  getPhotoOfUserController,
  addNewPhotoController,
  addCommentToPhotoController,
} = require("../controllers/PhotoController");
const photoRouterAPI = express.Router();
const auth = require("../middlewares/AuthMiddleware");

photoRouterAPI.use(auth);
photoRouterAPI.get("/photosOfUser/:id", getPhotoOfUserController);
photoRouterAPI.post("/photos/new", addNewPhotoController);
photoRouterAPI.post("/commentsOfPhoto/:photo_id", addCommentToPhotoController);

module.exports = photoRouterAPI;
