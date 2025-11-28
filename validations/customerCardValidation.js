const Joi = require("joi");

const validateCustomerCard = (customerCard) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        phone: Joi.string().required(),
        number: Joi.string().required(),
        year: Joi.string().required(),
        month: Joi.string().required(),
        is_active: Joi.boolean().required(),
        is_main: Joi.boolean().required(),
        customer_id: Joi.number().required(),
    });

    return schema.validate(customerCard);
};

module.exports = { validateCustomerCard };