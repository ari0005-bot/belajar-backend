const responSukses = (res, code, message, data) => {
    res.status(code).json({status:"success", message, data});
};

const responNotFound = (res, message) => {
    return res.status(404).json({succes:"error", message});
};

const responValidasi = (res, message = "Validasi gagal", data = []) => {
    return res.status(422).json({
        status: "error",
        message,
        data
    });
};


export {
    responSukses,
    responNotFound,
    responValidasi
};