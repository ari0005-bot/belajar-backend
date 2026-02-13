const resSukses = (res, code, status, message, data) => {
    return res.status(code).json({status, message, data})
}

const resError = (res, code, status, message, data) => {
    return res.status(code).json({status, message, data})
}

export {resSukses, resError}