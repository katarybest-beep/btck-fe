const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const schemaInfo = new Schema({
  version: String,
  load_date_time: { type: Date, default: Date.now },
});

const SchemaInfo = model("SchemaInfo", schemaInfo);

module.exports = SchemaInfo;
