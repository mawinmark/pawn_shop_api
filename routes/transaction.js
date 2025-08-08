const express = require("express");
const router = express.Router();
const transactionService = require("../services/transaction.service");
const userService = require("../services/user.service");

router.post("/interest/list", async function (req, res, next) {
  const token = req.body.token;
  const shop = req.body.shop;
  if (token != null && shop != null) {
    if (await userService.checkPermission(token, shop)) {
      try {
        res.json(await transactionService.getInterestList(shop));
      } catch (err) {
        console.error(`Error! can't query data. `, err.message);
        next(err);
      }
    } else {
      res.status(400).json("You don't have permission");
    }
  } else {
    res.status(400).json("Invalid parameter.");
  }
});

module.exports = router;
