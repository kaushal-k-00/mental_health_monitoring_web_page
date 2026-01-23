const express = require("express");
const app = express();
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");
const connectMongo = require("./db/db");
const cors = require("cors")

dotenv.config();
connectMongo();
app.get("/healthcheck", (req, res) => {
  res.send("Server is running");
});

app.use(express.json());
app.use(cors());

app.get("/app", (req, res) => {
  res.send("Hello World!");
});
app.use("/api/auth", authRoutes);

const port = process.env.PORT;

app.listen(port, () => {
  console.log(` app listening on port ${port}`);
});
