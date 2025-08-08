const express = require("express");
const router = express.Router();
const partnerService = require("../services/partner.service");

router.post("/list", async function (req, res, next) {
  const uid = req.body.uid;
  if (uid != null) {
    try {
      res.json(await partnerService.getPartenrList(uid));
    } catch (err) {
      console.error(`Error! can't query data. `, err.message);
      next(err);
    }
  } else {
    res.status(400).json("Invalid parameter.");
  }
});

router.post("/add", async function (req, res, next) {
  const uid = req.body.uid;
  const name = req.body.name;
  if (uid != null && name != null) {
    try {
      res.json(await partnerService.addPartner(uid, name));
    } catch (err) {
      console.error(`Error! can't query data. `, err.message);
      next(err);
    }
  } else {
    res.status(400).json("Invalid parameter.");
  }
});

module.exports = router;
