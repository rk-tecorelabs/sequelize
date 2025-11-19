exports.formatJoiErrors = (details) => {
    return details.map(err => ({
        message: err.message.replace(/"/g, ""),
    }));
}