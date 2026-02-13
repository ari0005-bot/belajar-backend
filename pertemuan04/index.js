import fs from "fs";

// Susunan sintaks menulis file secara synchronus
// fs.writeFileSync("nama_file")
// fs.writeFileSync("text.txt", "Belajar nulis menggunakan node")

console.log(fs.readFileSync("tes.txt", "utf-8"));
