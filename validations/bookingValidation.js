const Joi = require("joi");

const validateBooking = (booking) => {
    const schema = Joi.object({
        createdAt: Joi.string().required(),
        finished: Joi.string().required(),
        discount_coupon_id: Joi.number().required(),
        ticket_status_id: Joi.number().required(),
        cart_id: Joi.number().required(),
        delivery_method_id: Joi.number().required(),
        payment_method_id: Joi.number().required(),
    });

    return schema.validate(booking);
};

module.exports = { validateBooking };