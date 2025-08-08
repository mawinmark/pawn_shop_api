const express = require("express");
const router = express.Router();
const userService = require("../services/user.service");
const sha1 = require("sha1");

router.post("/signin", async function (req, res, next) {
  const username = req.body.username;
  const password = req.body.password;
  if (username != null && password != null) {
    try {
      res.json(await userService.signIn(username, sha1(password)));
    } catch (err) {
      console.error(`Error! can't query data. `, err.message);
      next(err);
    }
  } else {
    res.status(400).json("Invalid parameter.");
  }
});

module.exports = router;
