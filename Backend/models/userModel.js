const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {},
  {
    strict: false,
    timestamps: true,
  }
);
const User = mongoose.model("User", userSchema, "user", {
  strict: false,
  timestamps: true,
});

module.exports = User;
