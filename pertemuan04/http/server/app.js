//1
import http from "http";


const server = http.createServer((req, res) => {
    // ini buat cek url yang diakses oleh client
    
    console.log(req.url);
    // ini buat cek statusCode
    console.log(res.statusCode);
    
    // kirim data ke client
    // res.setHeader("Content-Type", "text/plain")
    // res.end("Ini data yang dikirimkan dari server, untuk client");
    // res.end();
    
    // =========================================================
    //    res.setHeader("Content-Type", "text/plain")
    //    if (req.url === "/data") {
    //     res.write("Ini data yang dikirimkan");
    //     res.end();
    //    } else {
    //     res.write("Selamat datang")
    //     res.end()
    //    }
    // =========================================================

    // =========================================================
    // res.setHeader("Content-Type", "application/json");
    //    if (req.url === "/data") {
    //     res.write(JSON.stringify({ username: "Adit", pass: "aditaja"}));
    //     res.end();
    //    } else {
    //     res.write(JSON.stringify({ error: "Page Not Found"}))
    //     res.end()
    //    }
    // =========================================================

    // =========================================================
    // res.setHeader("Content-Type", "application/json");
    // if (req.url === "/data") {
    //     res.write(JSON.stringify(("mesaage: error")));
    //     res.end();
    // } else if (req.url === "/user") {
    //     res.write(JSON.stringify({ussername: "Adit", pass: "adi"}));
    //     res.end();  
    // } else {
    //     res.write(JSON.stringify({error: "Page Not Found"}))
    // }
    // =========================================================

    // =========================================================
    const ar = [];
    ar.push({buah :"Anggur"})
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/data") {
        res.write(JSON.stringify({message: "Sukses"}));
        res.end();
    } else if (req.url === "/user") {
        res.write(JSON.stringify({ussername: "Adit", pass: "adi"}));
        res.end();  
    } else if (req.url === "/json") {
        res.write(JSON.stringify(ar));
        res.end();
    } else {
        res.write(JSON.stringify({error: "Page Not Found"}));
        res.end();
    }
    // =========================================================

    
    
});

server.listen(3000, () => {
    console.log("server berjalan.......");
    
});