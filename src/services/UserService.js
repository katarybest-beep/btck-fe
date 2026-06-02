require("dotenv").config();
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const getUserListService = async (currentUser) => {
  try {
    const userList = await User.find({ _id: { $ne: currentUser.user_id } });
    console.log("🚀 ~ getUserListService ~ userList:", userList);

    return userList;
  } catch (error) {
    console.log("🚀 ~ getUserListService ~ error:", error);
    throw error;
  }
};

const getUserByIdService = async (id) => {
  try {
    const user = await User.findById(id);
    console.log("🚀 ~ getUserByIdService ~ user:", user);

    return user;
  } catch (error) {
    console.log("🚀 ~ getUserByIdService ~ error:", error);
    throw error;
  }
};

const handleRegisterService = async (data) => {
  try {
    const { login_name } = data;
    const user = await User.findOne({ login_name });

    if (user) {
      throw new Error("Login name already exists");
    }

    const newUser = await User.create(data);
    console.log("🚀 ~ handleRegisterService ~ newUser:", newUser);

    return newUser;
  } catch (error) {
    console.log("🚀 ~ handleRegisterService ~ error:", error);
    throw error;
  }
};

const handleLoginService = async (data) => {
  try {
    const { login_name, password } = data;
    const user = await User.findOne({ login_name, password });

    if (!user) {
      throw new Error("Login name or password incorrect");
    }

    const payload = {
      user_id: user._id,
      first_name: user.first_name,
      last_name: user.last_name,
      location: user.location,
      description: user.description,
      occupation: user.occupation,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "10h",
    });

    return {
      token,
      payload,
    };
  } catch (error) {
    console.log("🚀 ~ handleLoginService ~ error:", error);
    throw error;
  }
};

module.exports = {
  getUserListService,
  getUserByIdService,
  handleRegisterService,
  handleLoginService,
};
