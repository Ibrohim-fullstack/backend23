const Joi = require("joi");

const validateCustomerAddress = (customerAddress) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        street: Joi.string().required(),
        house: Joi.string().required(),
        flat: Joi.number().required(),
        location: Joi.string().required(),
        post_index: Joi.string().required(),
        info: Joi.string().required(),
        customer_id: Joi.number().required(),
        region_id: Joi.number().required(),
        district_id: Joi.number().required(),
    });

    return schema.validate(customerAddress);
};

module.exports = { validateCustomerAddress };