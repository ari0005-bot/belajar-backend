import http from "https";

// menentukan jenis reuest apa yangg akan di eksekusi
// bisa GET, PUTT, DELETE, POST

const request = http.request(
    "https://jsonplaceholder.typicode.com/users",
    (res) => {
        // res.on( "data", (data) => {
        //     console.log(data.toString());
        // });

        // // jika ada error menampilkan data API
        // res.on("error", (err) => {
        //     console.log(err.message);
            
        // });

        // digunakan untuk mengakhiri proses membaca data
        // res.on("end", () => {
            // console.log("end");
            // })
        // ===================================================================================================
            // ini versi 2 dalam membaca data
            // data yang didapatkan melalui event "data" itu sebenarnya masih dalam bentuk potongan / chunk
            //oleh karena itu perlu di gunakan secara manual agar datanya menjadi data utuh

            let data = "";
            res.on("data", (chunk) => {
                data += chunk;
            });

            // jika datanya sudah di terima maka event "end" akan dijalankan
            res.on("end", () => {
                console.log(JSON.parse(data));
                
            })
        //===================================================================================================  

    }
);
//   ini digunakan untuk kalau ternyata pas ngakses ke server itu ada error
// misal : waktu terlalu lama (timeout), url nya salah
request.on("error", (err) => {
    console.log(err.message);
    
});
request.end();