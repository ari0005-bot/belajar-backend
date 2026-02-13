
import { responSukses, responError } from "../../../shared/helpers/payload.js";
import { getAllTracer as getAllTracerModel, getTracerId, tambahData as tambahDataModel , 
  getByNamaBarang, hapusTracerById, ubahData as ubahDataModel , getNamaSama, 
  searchStatus, sortTracer, getTracerStatistics, getDashboardData } from "../../../infrastructure/database/models/tracerModel.js";

const getId = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await getTracerId(id);
    return responSukses(res, 200, "success", "Data Tracer Barang", result);
  } catch (error) {
    return responError(res, 500, error.message);
  }
};

const getAllTracer = async (req, res) => {
  try {
    const data = await getAllTracerModel(); 
    return responSukses(res, 200, "success", "Data Tracer", data);
  } catch (error) {
    return responError(res, 500, error.message);
  }
};

const tambahData = async (req, res) => {
  try {
    const { nama_barang } = req.body;

    const cek = await getByNamaBarang(nama_barang);
    if (cek.length > 0) {
      return responError(
        res,
        409,
        "error",
        `Nama barang (${cek[0].nama_barang}) sudah ada, silakan gunakan yang lain`
      );
    }

    const data = await tambahDataModel(req.body);
    return responSukses(res, 201, "success", "Data tracer berhasil disimpan", data);

  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return responError(
        res,
        409,
        "error",
        "Nama barang sudah ada, silakan gunakan yang lain"
      );
    }

    return responError(res, 500, "error", error.message);
  }
};

const hapusData = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await hapusTracerById(id);
    
    return responSukses(res, 200, "success", "Data berhasil dihapus", null);
  } catch (error) {
    return responError(res, 500, "error", error.message);
  }
};

const update = async (req, res) => {
  try {
    const id = req.params.id;
    const dataUpdate = req.body;

    const cek = await getNamaSama(dataUpdate.nama_barang, id);

    if (cek.length > 0) {
      return responError(
        res,
        409,
        "error",
        "Nama barang sudah digunakan data lain",
        null
      );
    }

    const data = await ubahDataModel(id, dataUpdate);

    return responSukses(res, 200, "success", "Data berhasil diubah", data);

  } catch (error) {
    return responError(res, 500, "error", error.message, null);
  }
};

const searchByStatus = async (req, res) => {
  try {
    const { key } = req.query;

    const data = await searchStatus(key);

    if (data.length === 0) {
      return responError(res, 404, "error", "Maaf, data status tracer tidak ditemukan", null);
    }

    return responSukses(res, 200, "success", "Hasil pencarian status tracer", data);

  } catch (error) {
    return responError(res, 500, "error", error.message, null);
  }
};

const sortTracerController = async (req, res) => {
  try {
    const { by, order } = req.query;

    const data = await sortTracer(by, order);
    return responSukses(res, 200, "success", "Data berhasil diurutkan", data);

  } catch (error) {
    return responError(res, 500, "error", error.message, null);
  }
};

const getStatisticsController = async (req, res) => {
  try {
    const data = await getTracerStatistics();
    return responSukses(res, 200, "success", "Statistik Data Tracer", data);
  } catch (error) {
    return responError(res, 500, "error", error.message, null);
  }
};

const getAllDataController = async (req, res) => {
  try {
    const data = await getAllTracerModel();
    return responSukses(res, 200, "success", "Semua Data Tracer", {all_data: data});
  } catch (error) {
    return responError(res, 500, "error", error.message, null);
  }
};

const getDashboardController = async (req, res) => {
  try {
    const data = await getDashboardData();
    return responSukses(res, 200, "success", "Dashboard Tracer App", {all_data: data});
  } catch (error) {
    return responError(res, 500, "error", error.message, null);
  }
};

const persentase = (part, total) => {
  if (total === 0) return "0.00";
  return ((part / total) * 100).toFixed(2);
};

export { getId, getAllTracer, tambahData, hapusData, update, searchByStatus, sortTracerController, getStatisticsController, getDashboardController, persentase };
