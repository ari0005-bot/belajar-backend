const express = require("express");
const sequelize = require("./infrastructure/config/koneksi");
const multer = require('multer');
const path = require('path');

const laporanRouter = require("./interface/http/laporan/router.js")

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'src/uploads/')
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
    }
});

const fileFilter = (req, file, cb) => {

    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Hanya file gambar yang diizinkan'), false);
    }
};

const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 
    }
});
app.use('/uploads', express.static('src/uploads'));


app.use("/laporan", laporanRouter);
app.use("/teknisi", require("./interface/http/teknisi/router.js"));

// app.get("/", async (req, res) => {
//     try {
//         await sequelize.authenticate();
//         return res.json({message: "Database berhasil terkoneksi"})
//     } catch (error) {
//         return res.json({message: error.message})
//     }
// })


app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});