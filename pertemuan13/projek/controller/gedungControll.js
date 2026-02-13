import { responSukses, responError } from "../payload/payload.js";
import {
  getAll,
  filterByCollumn,
  filterByHarga,
  tambahGedung,
  deleteGedung,
  updateGedung,
} from "../models/gedung.model.js";

const gedungAll = async (req, res) => {
  try {
    const hasil = await getAll();
    return responSukses(res, 200, "Success", "Data Gedung", hasil);
  } catch (error) {
    return responError(res, 500, "Error", error.message);
  }
};

const gedungByCollumn = async (req, res) => {
  try {
    const body = req.query.body;
    const result = await filterByCollumn(body);
    return responSukses(res, 200, "Success", "Data Gedung", result);
  } catch (error) {
    return responError(res, 500, "Error", error.message);
  }
};

const gedungByHarga = async (req, res) => {
  try {
    const { min, max } = req.query;
    const result = await filterByHarga(min, max);
    return responSukses(res, 200, "Success", "Data Gedung", result);
  } catch (error) {
    return responError(res, 500, "Error", error.message);
  }
};

const tambahGedungController = async (req, res) => {
  try {
    const { nama_pj, nama_gedung, lokasi, kategori, harga } = req.body;
    const result = await tambahGedung(nama_pj, nama_gedung, lokasi, kategori, harga);
    return responSukses(res, 201, "Success", "Gedung berhasil ditambahkan", result);
  } catch (error) {
    return responError(res, 500, "Error", error.message);
  }
};

const hapusGedungController = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await deleteGedung(id);
    return responSukses(res, 200, "Success", "Gedung berhasil dihapus", result);
  } catch (error) {
    return responError(res, 500, "Error", error.message);
  }
};

const updateGedungController = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_gedung, nama_pj, lokasi, kategori, harga } = req.body;
    const result = await updateGedung(id, nama_gedung, nama_pj, lokasi, kategori, harga);
    return responSukses(res, 200, "Success", "Gedung berhasil diupdate", result);
  } catch (error) {
    return responError(res, 500, "Error", error.message);
  }
};

export { 
  gedungAll, 
  gedungByCollumn, 
  gedungByHarga, 
  tambahGedungController, 
  hapusGedungController, 
  updateGedungController 
};
