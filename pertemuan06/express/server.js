import express from "express";
const app = express();

// route utama
app.get("/", (req, res) => {
    console.log(req.url);
    console.log(res.statusCode);

    res.send("Halo");
});

// route okrek
app.get("/okrek", (req, res) => {
    console.log(req.url);
    console.log(res.statusCode);

    res.send("Halo, okrek");
});

// kirim JSON
app.get("/json", (req, res) => {
    res.json({
        status: "OK",
        message: "Sukses",
        data: [
            {
                username: "Samson",
                pass: "samson123"
            }
        ],
    });
});

// seperti fitur search
// query param === search
app.get("/searchi", (req, res) => {
    const barang = req.query.barang;

    if(barang) {
        res.json(barang);
    };
    // nantinya bisa menjalankan query sql database

    res.json({
        status: "OK",
        message: "sukses",
        data: [
            { nama_produk: "kaos", stok: "12" },
            { nama_produk: "kaos_polos", stok: "14" },
            { nama_produk: "kaos partai", stok: "10" },
        ],
    });
});

// route param produk
app.get("/produk/:id", (req, res) => {

    res.json({
        status: "OK",
        message: "Sukses",
        data: [
            { nama_produk: "kaos", stok: "12" },
            { nama_produk: "kaos_polos", stok: "14" },
            { nama_produk: "kaos partai", stok: "10" }
        ],
    });
});

app.get("/santri/:id", (req, res) => {
    const data =[

         { id:1, nama: "Asep", nilai:30 },
         { id:2, nama:"Ujang", nilai: 100 },
         { id:3, nama:"samsul", nilai: 90},
         { id:4, nama:"adit", nilai: 80 },
    ];

    //  /santri/:id/:nama
    // const {id, nama} = req.params

    const id = req.params.id;
    // console.log(typeof id);
    

    const cari = data.find((item)=> item.id === parseInt(id));
    // console.log(cari);
    res.json(cari)
    
});

app.get("/search", (req, res) => {
    
    const data = [
        { id: 1, nama: "Asep", nilai: 30 },
        { id: 2, nama: "Ujang", nilai: 100 },
        { id: 3, nama: "Samsul", nilai: 90 },
        { id: 4, nama: "Adit", nilai: 80 },
    ];

    const genap = data.filter((dg) => dg.id % 2 === 0)
    const ganjil = data.filter((dg) => dg.id % 2 === 1)

    const mod = req.query.mod;
    if (mod === "ganjil") {
        res.json(ganjil);
    } else if (mod === "genap") {
        res.json(genap);
    }
});


// jalankan server
app.listen(3000, () => {
    console.log("Server berjalan");
});
