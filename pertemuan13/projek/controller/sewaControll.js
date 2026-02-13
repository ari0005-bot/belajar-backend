import { responSukses, responError } from "../payload/payload.js";
import {
  getAllSewa,
  getSewaById,
  tambahSewa,
  hapusSewa,
  updateSewa,
  getSewaByGedung
} from "../models/sewa.model.js";

const sewaAll = async (req, res) => {
  try {
    const hasil = await getAllSewa();
    return responSukses(res, 200, "Success", "Data Sewa", hasil);
  } catch (error) {
    return responError(res, 500, "Error", error.message);
  }
};

const sewaById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await getSewaById(id);
    return responSukses(res, 200, "Success", "Data Sewa", result);
  } catch (error) {
    return responError(res, 500, "Error", error.message);
  }
};

const tambahSewaController = async (req, res) => {
  try {
    const { nama_penyewa, checkin, checkout, gedung_id } = req.body;
    const result = await tambahSewa(nama_penyewa, checkin, checkout, gedung_id);
    return responSukses(res, 201, "Success", "Sewa berhasil ditambahkan", result);
  } catch (error) {
    return responError(res, 500, "Error", error.message);
  }
};

const hapusSewaController = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await hapusSewa(id);
    return responSukses(res, 200, "Success", "Sewa berhasil dihapus", result);
  } catch (error) {
    return responError(res, 500, "Error", error.message);
  }
};

const updateSewaController = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_penyewa, checkin, checkout, gedung_id } = req.body;
    const result = await updateSewa(id, nama_penyewa, checkin, checkout, gedung_id);
    return responSukses(res, 200, "Success", "Sewa berhasil diupdate", result);
  } catch (error) {
    return responError(res, 500, "Error", error.message);
  }
};

const sewaByGedung = async (req, res) => {
  try {
    const { gedung_id } = req.params;
    const result = await getSewaByGedung(gedung_id);
    return responSukses(res, 200, "Success", "Data Sewa berdasarkan Gedung", result);
  } catch (error) {
    return responError(res, 500, "Error", error.message);
  }
};

export { 
  sewaAll, 
  sewaById, 
  tambahSewaController, 
  hapusSewaController, 
  updateSewaController,
  sewaByGedung 
};
