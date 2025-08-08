const express = require("express");
const app = express();
const port = 3000;
const cors = require('cors');
const userRouter = require("./routes/user");
const partnerRouter = require('./routes/partner');
const ticketRouter = require('./routes/ticket');
const shopRouter = require('./routes/shop');

const corsOptions = {
  // origin: 'http://157.230.193.139',
  origin: 'http://localhost:3001',
  credentials: true,
};

app.use(cors(corsOptions));

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.get("/", (req, res) => {
  res.json({ message: "ok" });
});

app.use("/user", userRouter);

app.use("/partner", partnerRouter);

app.use("/ticket", ticketRouter);

app.use("/shop", shopRouter);

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  console.error(err.message, err.stack);
  res.status(statusCode).json({ message: err.message });
  return;
});

app.listen(port, () => {
  console.log(`Pawn shop app listening at http://localhost:${port}`);
});