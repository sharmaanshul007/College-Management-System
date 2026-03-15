const mongoose = require("mongoose");

const TimeTable = new mongoose.Schema({
  link: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  name:{
    type: String,
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model("Timetable", TimeTable);
