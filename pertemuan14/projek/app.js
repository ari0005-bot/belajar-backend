const express = require("express");
const sequelize = require("./koneksi.js");
const User = require("./src/models/userModel.js");
const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", async (req, res) => {
    try {
        await sequelize.authenticate();
        return res.json({message: "Database berhasil terkoneksi"})
    } catch (error) {
        return res.json({message: error.message})
    }
})

app.get("/users", async (req, res) => {
    try {
        const users = await User.findAll();
        return res.json({message: "Success", data: users});
    } catch (error) {
        return res.json({message: error.message})
    }
})

app.post("/users", async (req, res) => {
    try {
        const { firstName, lastName, tambahan } = req.body;
        const newUser = await User.create({ firstName, lastName, tambahan });
        return res.json({message: "User created", data: newUser});
    } catch (error) {
        return res.json({message: error.message})
    }
})

app.listen(PORT, () => {
    console.log("server berjalan");
});