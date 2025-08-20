const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    accountId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: "account",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false, // Disable the __v field});
  }
);

module.exports = mongoose.model("post", postSchema);
