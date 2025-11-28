const Joi = require("joi");

const validateCart = (cart) => {
    const schema = Joi.object({
        createdAt: Joi.string().required(),
        finishedAt: Joi.string().required(),
        customer_id: Joi.number().required(),
        ticket_status_id: Joi.number().required(),
    });

    return schema.validate(cart);
};

module.exports = { validateCart };