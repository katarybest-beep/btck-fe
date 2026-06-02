const {
  getUserListService,
  getUserByIdService,
  handleRegisterService,
  handleLoginService,
} = require("../services/UserService");

const getUserListController = async (req, res) => {
  try {
    const currentUser = req.user;
    const userList = await getUserListService(currentUser);

    if (!userList || userList.length === 0) {
      return res.status(404).json({
        message: "Not found",
        data: userList,
      });
    }

    return res.status(200).json({
      message: "Success",
      data: userList,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed",
      error,
    });
  }
};

const getUserByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await getUserByIdService(id);

    if (!user) {
      return res.status(404).json({
        message: "Not found",
        data: user,
      });
    }

    return res.status(200).json({
      message: "Success",
      data: user,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed",
      error,
    });
  }
};

const handleRegisterController = async (req, res) => {
  try {
    const data = req.body;
    console.log("🚀 ~ handleRegisterController ~ data:", data);
    const result = await handleRegisterService(data);

    return res.status(201).json({
      message: "Success",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed",
      error: error.message,
    });
  }
};

const handleLoginController = async (req, res) => {
  try {
    const data = req.body;
    console.log("🚀 ~ handleLoginController ~ data:", data);
    const result = await handleLoginService(data);

    return res.status(200).json({
      message: "Success",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed",
      error: error.message,
    });
  }
};

const handleLogoutController = async (req, res) => {
  try {
  } catch (error) {
    return res.status(400).json({
      message: "Failed",
      error,
    });
  }
};

module.exports = {
  getUserListController,
  getUserByIdController,
  handleRegisterController,
  handleLoginController,
  handleLogoutController,
};
