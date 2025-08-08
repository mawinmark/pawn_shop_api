const express = require("express");
const router = express.Router();
const ticketService = require("../services/ticket.service");
const userService = require("../services/user.service");


router.post("/number/type/list", async function (req, res, next) {
  try {
    res.json(await ticketService.getNumberTypeList());
  } catch (err) {
    console.error(`Error! can't query data. `, err.message);
    next(err);
  }
});

router.post("/add", async function (req, res, next) {
  const uid = req.body.uid;
  const date = req.body.date;
  const value = req.body.value;
  const shop = req.body.shop;
  const partner = req.body.partner;
  if (value != null && shop != null && partner != null && date != null && uid != null) {
    try {
      const permission = await userService.getUsers(uid);
      if (permission != null) {
        res.json(await ticketService.addTicket(date, shop, partner, value));
      } else {
        res.status(400).json("You don't have permission");
      }
    } catch (err) {
      console.error(`Error! can't query data. `, err.message);
      next(err);
    }
  } else {
    res.status(400).json("Invalid parameter.");
  }
});

router.post("/list", async function (req, res, next) {
  const date = req.body.date;
  const uid = req.body.uid;
  if (date != null && uid != null) {
    try {
      res.json(await ticketService.getTicketList(uid, date));
    } catch (err) {
      console.error(`Error! can't query data. `, err.message);
      next(err);
    }
  } else {
    res.status(400).json("Invalid parameter.");
  }
});

router.post("/get", async function (req, res, next) {
  const date = req.body.date;
  const uid = req.body.uid;
  const number = req.body.number;
  if (date != null && uid != null && number != null) {
    try {
      const data = [];
      if (number.length > 0) {
        for (const element of number) {
          const value = await ticketService.getTicketByNumber(uid, date, element);
          if (value.data != null) {
            data.push(value.data);
          }        
        }
      }
      res.json({ error: 0, data });
    } catch (err) {
      console.error(`Error! can't query data. `, err.message);
      next(err);
    }
  } else {
    res.status(400).json("Invalid parameter.");
  }
});

router.post("/date", async function (req, res, next) {
  const uid = req.body.uid;
  if (uid != null) {
    try {
      res.json(await ticketService.getDateTicket(uid));
    } catch (err) {
      console.error(`Error! can't query data. `, err.message);
      next(err);
    }
  } else {
    res.status(400).json("Invalid parameter.");
  }
});

router.post("/delete", async function (req, res, next) {
  const uid = req.body.uid;
  const ticket = req.body.ticket;
  if (uid != null && ticket != null) {
    try {
      const permission = await userService.getUsers(uid);
      if (permission != null) {
        res.json(await ticketService.deleteTicket(ticket));
      } else {
        res.status(400).json("You don't have permisson.");
      }
    } catch (err) {
      console.error(`Error! can't query data. `, err.message);
      next(err);
    }
  } else {
    res.status(400).json("Invalid parameter.");
  }
});

router.post("/type/list", async function (req, res, next) {
  try {
    res.json(await ticketService.getTicketTypeList());
  } catch (err) {
    console.error(`Error! can't query data. `, err.message);
    next(err);
  }
});

router.post("/update", async function (req, res, next) {
  const uid = req.body.uid;
  const ticket = req.body.ticket;
  const partner = req.body.partner;
  const price = req.body.price;
  const type = req.body.type;
  if (uid != null && ticket != null && partner != null && price != null && type != null) {
    try {
      const permission = await userService.getUsers(uid);
      if (permission != null) {
        res.json(await ticketService.updateTicket(ticket, partner, price, type));
      } else {
        res.status(400).json("You don't have permisson.");
      }
    } catch (err) {
      console.error(`Error! can't query data. `, err.message);
      next(err);
    }
  } else {
    res.status(400).json("Invalid parameter.");
  }
});

module.exports = router;
