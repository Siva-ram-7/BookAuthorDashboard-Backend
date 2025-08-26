const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  authorName: {
    type: String,
    required: [true, "please enter a name"],
    lowercase: true,
  },
  email: {
    type: String,
    required: [true, "please enter a email"],
    unique: true,
    lowercase: true,
    match: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
  },
  password: {
    type: String,
    required: [true, "please enter a password"],
    minlength: 8,
  },
});

const User = mongoose.model("User", UserSchema);
module.exports = User;
