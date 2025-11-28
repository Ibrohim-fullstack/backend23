const Joi = require("joi");

const validateTicket = (ticket) => {
    const schema = Joi.object({
        price: Joi.number().required(),
        service_fee: Joi.number().required(),
        ticket_type: Joi.string().required(),
        ticket_status_id: Joi.number().required(),
        event_id: Joi.number().required(),
        seat_id: Joi.number().required(),
    });

    return schema.validate(ticket);
};

module.exports = { validateTicket };