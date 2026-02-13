const authMiddleware = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  
  if (!apiKey) {
    return res.status(401).json({
      status: 'Error',
      message: 'API key tidak ditemukan'
    });
  }
  
  if (apiKey !== 'secret-key-123') {
    return res.status(403).json({
      status: 'Error', 
      message: 'Invalid API key'
    });
  }
  
  next();
};

const validateGedung = (req, res, next) => {
  const { nama_pj, nama_gedung, lokasi, kategori, harga } = req.body;
  
  if (!nama_pj || !nama_gedung || !lokasi || !kategori || !harga) {
    return res.status(400).json({
      status: 'Error',
      message: 'Ini tidak boleh kosong'
    });
  }
  
  const validKategori = ['ekonomi', 'standard', 'vip'];
  if (!validKategori.includes(kategori)) {
    return res.status(400).json({
      status: 'Error',
      message: 'Invalid karena kategori harus salah satu dari ekonomi, standard, vip'
    });
  }
  
  if (isNaN(harga) || harga <= 0) {
    return res.status(400).json({
      status: 'Error',
      message: 'Harga harus berupa angka positif'
    });
  }
  
  next();
};

const validateSewa = (req, res, next) => {
  const { nama_penyewa, checkin, checkout, gedung_id } = req.body;
  
  if (!nama_penyewa || !checkin || !checkout || !gedung_id) {
    return res.status(400).json({
      status: 'Error',
      message: 'Ini harus diisi semua'
    });
  }
  
  if (isNaN(gedung_id) || gedung_id <= 0) {
    return res.status(400).json({
      status: 'Error',
      message: 'gedung_id harus berupa angka positif'
    });
  }
  
  const checkinDate = new Date(checkin);
  const checkoutDate = new Date(checkout);
  
  if (isNaN(checkinDate.getTime()) || isNaN(checkoutDate.getTime())) {
    return res.status(400).json({
      status: 'Error',
      message: 'Invalid data format untuk checkin atau checkout'
    });
  }
  
  if (checkoutDate <= checkinDate) {
    return res.status(400).json({
      status: 'Error',
      message: 'Checkout harus lebih besar dari checkin'
    });
  }
  
  next();
};

export { authMiddleware, validateGedung, validateSewa };
