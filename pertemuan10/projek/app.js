import express from "express";
import routerBuah from "./routes/buahRoute.js";

const app = express();
const PORT = 5000;

// middleware agar bisa terima JSON
app.use(express.json());

// ini app middleware
// grouping route
// app.use((req, res, next) => {
//     console.log("ini dari middleware yang pertama", req.url);
//     next();

// });

app.use("/buah", routerBuah);

app.listen(PORT, () => {
    console.log("Server berjalan");
});
