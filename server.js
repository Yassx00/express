const express = require("express");
const app = express();
require("dotenv").config();
const path = require("path");

const port = process.env.port || 5000;

app.set("view engine", "ejs");

app.get("/services", (req, res) => {
  res.render("services");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

app.get("/", (req, res) => {
  const date = new Date();
  const hours = date.getHours();
  const day = date.getDay();

  if ((hours >= 9 && hours < 17) &&(day <6 && day > 1)) {
    res.render("Home");
  } else {
    res.render("Closed");
  }
});

app.listen(port, () => console.log(`server is running on port ${port}`));
