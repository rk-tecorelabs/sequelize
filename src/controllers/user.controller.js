const User = require("../models/user.model");
const { formatJoiErrors } = require("../utils/formatJoiError");
const { success, error } = require("../utils/response");
const { createUserValidation, updateUserValidation } = require("../validations/user.validation");

exports.createUser = async (req, res, next) => {
    try {
        // Validation request
        await createUserValidation().validateAsync(req.body || {});
        const { name, email, password } = req.body;

        // Check existing User
        const user = await User.findOne({ where: { email: email } });
        if(user) {
            return error(res, { message: "User Already Exists", status: 400 });
        }

        // Create User
        const newUser = await User.create({
            name: name,
            email: email,
            password: password,
        });

        return success(res, { message: 'User Created Successfully', data: newUser, status: 201 })
    } catch (err) {
        if(err.isJoi) {
            return error(res, { message: "Validation Failed", status: 400, errors: formatJoiErrors(err.details)   })
        }
        next(err);
    }
};

exports.getAllUsers = async (req, res, next) => {
    try {
        let { page_no, page_size }  = req.query;
        if(!page_no) page_no = 1;
        if(!page_size) page_size = 1;

        const offset = (page_no - 1) * page_size;

        const { count, rows } = await User.findAndCountAll({
            attributes: { exclude: ['password'] }, // prevent looking sensitive data
            offset,
            limit: page_size,
        });

        return success(res, { message: "All Users List", data: rows, status: 200, meta: { total: count, currentPage: page_no, totalPage: Math.ceil(count / page_size) } });
    } catch (err) {
        next(err);
    }
}

exports.updateUser = async (req, res, next) => {
    try {
        await updateUserValidation().validateAsync(req.body || {});
        const { id, name } = req.body;

        const user = await User.findOne({ where: { id } });
        if(!user) {
            return error(res, { message: "User not found", status: 404 });
        }

        const updateUser = await user.update({ name });

        return success(res, { message: "User Update Successfully", data: updateUser, status: 201 });
        
    } catch (err) {
        if(err.isJoi) {
            return error(res, { message: "Validation Failed", status: 400, errors: formatJoiErrors(err.details)   })
        }
        next(err);
    }
}