import { koneksi } from "../../../infrastructure/database/db.js";
import { responError } from "../../../shared/helpers/payload.js";

const chekin = async (req, res, next) => {
  try {
    const id = req.params.id;

    const [rows] = await koneksi.query(
      "SELECT * FROM tracer_barang WHERE id_tracer = ?",
      [id]
    );

    if (rows.length === 0) {
      return responError(res, 404, "error", "Maaf, data tracer tidak ditemukan");
    }

    req.tracer = rows[0];
    next();
  } catch (error) {
    return responError(res, 500, "error", error.message);
  }
};

const validasiInput = (req, res, next) => {
  try {
    const { nama_barang, lokasi, deskripsi, status, kontak_pelapor } = req.body;

    if (!nama_barang || !lokasi || !deskripsi || !kontak_pelapor) {
      return responError(
        res,
        400,
        "error",
        "Nama barang, Lokasi, Deskripsi, Kontak pelapor wajib diisi"
      );
    }

    if (nama_barang.length > 50) {
      return responError(res, 400, "error", "Nama barang maksimal 50 karakter");
    }


    next();
  } catch (error) {
    return responError(res, 500, "error", error.message);
  }
};

const validasiQuery = (req, res, next) => {
  try {
    const { key, by, order } = req.query;

    if (req.path.includes("/status") && !key) {
      return responError(res, 400, "error", "Maaf, key tidak boleh kosong");
    }

    if (req.path.includes("/sort")) {
      if (!by) {
        return responError(res, 400, "error", "Parameter 'by' wajib diisi");
      }

      const allowed = ["nama_barang", "lokasi", "status", "tgl_lapor"];
      if (!allowed.includes(by)) {
        return responError(res, 400, "error", "Field sorting tidak valid");
      }

      if (order && !["asc", "desc"].includes(order.toLowerCase())) {
        return responError(res, 400, "error", "Order hanya boleh asc atau desc");
      }
    }

    next();
  } catch (error) {
    return responError(res, 500, "error", error.message);
  }
};

export { chekin, validasiInput, validasiQuery };
