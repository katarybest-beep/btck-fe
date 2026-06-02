const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const userSchema = new Schema({
  login_name: { type: String, required: true },
  password: { type: String, required: true },
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  location: { type: String },
  description: { type: String },
  occupation: { type: String },
});

const User = model("Users", userSchema);

module.exports = User;
