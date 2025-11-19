const Joi = require("joi");

const createUserValidation = () => Joi.object({
    name: Joi.string().required().min(2).max(40),
    email: Joi.string().email().required(),
    password: Joi.string().required().min(6),
}).options({ abortEarly: false, allowUnknown: false });

const updateUserValidation = () => Joi.object({
    id: Joi.string().required().uuid(),
    name: Joi.string().min(2).max(40)
}).options({ abortEarly: false, allowUnknown: false });

module.exports = { createUserValidation, updateUserValidation };