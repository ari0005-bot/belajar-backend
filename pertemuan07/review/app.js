import express from "express";
import { data } from "./models/data.js"

const app = express();

// ini wajib ada kalau mau menerima kiriman data json
app.use(express.json());
   
app.get("/", (req, res) => {

    // style 1
    // res.json({message: "sukses",data});

    // style 2
    res.status(200).json({ message: "Sukses", data})

});

app.get ("/santri/:id", (req, res) => {
    const id = req.params.id;

    const result = data.find((snt) => snt.id === parseInt(id));
    if (!result) {
        return res.status(404).json({ message: "Data tidak ditemukan", data: null})
    }
    return res.status(200).json({ message: "Data santri", data: result})
});

app.get("/santri", (req, res) => {
    // gimana jika kalau tidak ada query nya mya saya tampilin semua data
    // jika ada query saya cek query nya

    const cekNama = req.query.nama;
    if (!cekNama) {
        return res.status(200).json({message: "Data santri", data});
    } else {
        const hasil = data.find((snt) => snt.nama === cekNama);
        if (hasil) {
        return res.status(200).json({message: "Data santri", data: hasil});
        } else {
        return res.status(404).json({message: "Data tidak ditemukan", data: null});
        }
    }
});

app.post("/santri", (req, res) => {
    // ini buat nangkep dari client
    // console.log(req.body.nama);

    const { nama, nilai } = req.body;

    const a = ({id: data.length + 1, nama, nilai });
    data.push(a);
    res.status(201).json({message: "Data berhasil ditambahkan", data})
    
});

app.delete("/santri/:id", (req, res) => {
   const id = parseInt(req.params.id);

// findIndex : mencari posisi array yang ada dimana letaknya
// yanf di kembalikan dari findIndex itu index array nya, bukan nilai dari id y
// nah kalau dia gak ketemu id yang sama 
// maka find index akan, mengembalikan nilai index -1

// splice
// hapus data array berdasarkan index

    const index = data.findIndex(item => item.id === id);

    data.splice(index, 1);

    res.status(200).json({message: "Data berhasil dihapus",data});
});

app.put("/santri/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { nama, nilai } = req.body;

  const index = data.findIndex(item => item.id === id);


  data[index] = {id,nama,nilai};

  res.status(200).json({message: "Data berhasil diupdate",data: data[index]});
});



app.listen(3000, () => {
    console.log("server berjalan....");
});

