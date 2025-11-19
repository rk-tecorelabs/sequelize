exports.success = (res, {
    message = "Success",
    data = {},
    status = 200,
    meta = null
}) => {
    const response = { success: true, message, data };
    if(meta) response.meta = meta;      // pagination, count, etc

    return res.status(status).json(response);
};

exports.error = (res, {
    message = "Something went wrong",
    status = 500,
    code = "SERVER_ERROR",
    errors = null
}) => {
    const response = { success: false, message, code };
    if(errors) response.errors = errors;

    return res.status(status).json(response);
};