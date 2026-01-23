const express = require("express");
const {
  resetPassword,
  login,
  signup,
} = require("../controller/authController");
const router = express();

router.get("/healthcheck", (req, res) => {
  res.send("Hello World!");
});

router.post("/signup", signup);

router.post("/login", login);

router.post("/resetPassword", resetPassword);

module.exports = router;
