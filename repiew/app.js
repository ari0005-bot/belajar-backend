const express = require("express");
const router = require("./router/router.js");
const app = express();

app.use(express.json());
app.use("/tes", router)
app.listen(3000, () => {
    console.log("server berjalan");
    
})