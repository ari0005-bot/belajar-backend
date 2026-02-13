const responSukses = (res, code, message, data = null) => {
    res.status(code).json({message, data});
};

const responNotFound = (res, message, ) => {
    return res.status(404).json({success:false, message})
}

const responValidasi = (res, message = "Validasi gagal", errors = []) => {
    return res.status(400).json({
        success: false,
        message,
        errors
    });
};


export {
    responSukses,
    responNotFound,
    responValidasi
};