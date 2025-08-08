const express = require("express");
const router = express.Router();
const shopService = require("../services/shop.service");
const userService = require("../services/user.service");

router.post("/interest/list", async function (req, res, next) {
  const token = req.body.token;
  const shop = req.body.shop;
  if (token != null && shop != null) {
    if (await userService.checkPermission(token, shop)) {
      try {
        res.json(await shopService.getInterestList(shop));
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

router.post("/item/list", async function (req, res, next) {
  const token = req.body.token;
  const shop = req.body.shop;
  if (token != null && shop != null) {
    if (await userService.checkPermission(token, shop)) {
      try {
        res.json(await shopService.getItemList(shop));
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

router.post("/gold/percen/list", async function (req, res, next) {
  const token = req.body.token;
  const shop = req.body.shop;
  if (token != null && shop != null) {
    if (await userService.checkPermission(token, shop)) {
      try {
        res.json(await shopService.getGoldPercenList(shop));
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

router.post("/item/unit/list", async function (req, res, next) {
  const token = req.body.token;
  const shop = req.body.shop;
  if (token != null && shop != null) {
    if (await userService.checkPermission(token, shop)) {
      try {
        res.json(await shopService.getItemUnitList(shop));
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

router.post("/item/weight/list", async function (req, res, next) {
  const token = req.body.token;
  const shop = req.body.shop;
  if (token != null && shop != null) {
    if (await userService.checkPermission(token, shop)) {
      try {
        res.json(await shopService.getItemWeightList(shop));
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

router.post("/customer/list", async function (req, res, next) {
  const token = req.body.token;
  const shop = req.body.shop;
  if (token != null && shop != null) {
    if (await userService.checkPermission(token, shop)) {
      try {
        res.json(await shopService.getCustomerList(shop));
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
