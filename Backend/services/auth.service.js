const user = require("../models/userModel");

const signupService = async (body) => {
  const newuser = new user({ ...body });
  await newuser.save();
  return newuser;
};

const loginService = async (body) => {
  const { email, password } = body;
  const isuser = await user.findOne({ email: email });

  if (!isuser) {
    return { login: false, message: "User not found" };
  }

  const isCorrect = isuser.password == password;

  return {
    login: isCorrect,
    message: isCorrect ? "Login Successfull" : "Invalid email or password",
    name: isCorrect ? isuser.name : "",
  };
};
const resetPasswordService = async (req, res) => {};

module.exports = { loginService, signupService, resetPasswordService };
