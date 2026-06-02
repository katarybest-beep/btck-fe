const User = require("../models/User");
const Photo = require("../models/Photo");

const getPhotoOfUserService = async (id) => {
  try {
    const user = await User.findById(id);
    const photoList = await Photo.find({ user_id: id });

    const result = {
      user: {
        _id: user._id,
        first_name: user.first_name,
        last_name: user.last_name,
      },
      photoList,
    };
    console.log("🚀 ~ getPhotoOfUserService ~ result:", result);

    return result;
  } catch (error) {
    console.log("🚀 ~ getPhotoOfUserService ~ error:", error);
    throw error;
  }
};

const addNewPhotoService = async (currentUser, data) => {
  try {
    const { file_name } = data;
    const { user_id } = currentUser;

    const photo = {
      file_name,
      date_time: new Date(),
      user_id,
      comments: [],
    };

    const newPhoto = await Photo.create(photo);
    console.log("🚀 ~ addNewPhotoService ~ newPhoto:", newPhoto);

    return newPhoto;
  } catch (error) {
    console.log("🚀 ~ addNewPhotoService ~ error:", error);
    throw error;
  }
};

const addCommentToPhotoService = async (photo_id, currentUser, data) => {
  try {
    const { user_id, first_name, last_name } = currentUser;
    const { comment } = data;

    const photo = await Photo.findById(photo_id);
    console.log("🚀 ~ addCommentToPhotoService ~ photo:", photo);
    const comments = photo.comments;

    const newComment = {
      comment,
      date_time: new Date(),
      user_id,
      user_first_name: first_name,
      user_last_name: last_name,
    };
    console.log("🚀 ~ addCommentToPhotoService ~ newComment:", newComment);
    comments.push(newComment);
    await photo.save();
    console.log("🚀 ~ addCommentToPhotoService ~ photo:", photo);

    return photo;
  } catch (error) {
    console.log("🚀 ~ addCommentToPhotoService ~ error:", error);
    throw error;
  }
};

module.exports = {
  getPhotoOfUserService,
  addNewPhotoService,
  addCommentToPhotoService,
};
