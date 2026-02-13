import express from "express";
import dataRoutes from "./routes/dataRoutes.js";

const app = express();
const PORT = 3001;

app.use(express.json());
app.use("/", dataRoutes);


app.listen(PORT, () => {
  console.log("Server berjalan...");
});
