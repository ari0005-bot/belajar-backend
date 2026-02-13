const bcrypt = require("bcryptjs");
const { findId } = require("../user/service.js");
const { resGagal } = require("../helpers/payloads.js");

const confirmPassword = async (req, res, next) => {
  try {
    const { password } = req.body;

    // cek password diisi
    if (!password) {
      return resGagal(res, 400, "Password wajib diisi");
    }

    // ambil data user dari token (req.user dari middleware JWT)
    const user = await findId(req.user.id);

    if (!user) {
      return resGagal(res, 404, "User tidak ditemukan");
    }

    // bandingkan password input vs hash database
    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
      return resGagal(res, 401, "Password salah");
    }

    // jika password benar lanjut ke controller
    next();
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

module.exports = confirmPassword;
