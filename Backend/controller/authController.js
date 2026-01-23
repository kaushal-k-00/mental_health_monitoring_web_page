const { signupService, loginService } = require("../services/auth.service");

const signup = async (req, res) => {
  const body = req.body;
  const { email, password, name } = body;

  if (!email || !password || !name) {
    return res.status(404).send("email, name and password is required");
  }
  const user = await signupService(body);
  return res.send(user);
};

const login = async (req, res) => {
  const body = req.body;
  const { email, password } = body;
  if (!email || !password) {
    return res.status(404).send("email and password is required");
  }
  const user = await loginService(body);
  return res.send(user);
};

const resetPassword = async (req, res) => {};

module.exports = { signup, login, resetPassword };
