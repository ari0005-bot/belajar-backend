process.env.TZ = "Asia/Jakarta";
const express = require("express");
const path = require("path");

const routeUser = require("./user/routes.js");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users", routeUser);
const PORT = 3000;

app.listen(PORT, () => {
  console.info(`Server berjalan di port ${PORT} ${new Date()}`);
});
