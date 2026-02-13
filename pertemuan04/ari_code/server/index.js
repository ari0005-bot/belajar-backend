import http from "http";

const server = http.createServer((req, res) => {

    const dataJs = [
        { id: 1, nama_jurusan: "PPW" },
        { id: 2, nama_jurusan: "PPW" },
        { id: 3, nama_jurusan: "PPW" }
    ];

    console.log(req.url);

    res.setHeader("Content-Type", "application/json");

    if (req.url === "/jurusan") {
        res.statusCode = 200;
        res.end(JSON.stringify(dataJs));
    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ message: "data tidak ditemukan brooo.." }));
    }
});

server.listen(3000, () => {
    console.log("server berjalan.......");
    
});