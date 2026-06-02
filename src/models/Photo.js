const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const commentSchema = new Schema({
  comment: String,
  date_time: { type: Date, default: Date.now },
  user_id: Schema.Types.ObjectId,
  user_first_name: String,
  user_last_name: String,
});

const photoSchema = new Schema({
  file_name: { type: String, required: true },
  date_time: { type: Date, default: Date.now },
  user_id: Schema.Types.ObjectId,
  comments: [commentSchema],
});

const Photo = model("Photos", photoSchema);

module.exports = Photo;
