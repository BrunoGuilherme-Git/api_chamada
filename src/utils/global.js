global.createError = function createError(err, errorCode) {

    let obj = {
        codigo: errorCode,
        erro: err.message
    }

    return obj;
}
