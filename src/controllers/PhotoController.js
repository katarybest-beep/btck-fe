const {
  getPhotoOfUserService,
  addNewPhotoService,
  addCommentToPhotoService,
} = require("../services/PhotoService");

const getPhotoOfUserController = async (req, res) => {
  try {
    const { id } = req.params;
    const photoList = await getPhotoOfUserService(id);

    if (!photoList) {
      return response.status(404).json({
        message: "Not found",
        data: photoList,
      });
    }

    return res.status(200).json({
      message: "Success",
      data: photoList,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed",
      error: error.message,
    });
  }
};

const addNewPhotoController = async (req, res) => {
  try {
    const currentUser = req.user;
    const data = req.body;

    const newPhoto = await addNewPhotoService(currentUser, data);

    return res.status(201).json({
      message: "Success",
      data: newPhoto,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed",
      error: error.message,
    });
  }
};

const addCommentToPhotoController = async (req, res) => {
  try {
    const { photo_id } = req.params;
    const currentUser = req.user;
    const data = req.body;

    const newComment = await addCommentToPhotoService(
      photo_id,
      currentUser,
      data,
    );

    return res.status(201).json({
      message: "Success",
      data: newComment,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed",
      error: error.message,
    });
  }
};

module.exports = {
  getPhotoOfUserController,
  addNewPhotoController,
  addCommentToPhotoController,
};
