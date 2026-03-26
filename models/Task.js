const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    staffId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    section: {
      type: String,
      default: "general",
    },
    status: {
      type: String,
      enum: ["À faire", "En cours", "Terminé"],
      default: "À faire",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", TaskSchema);