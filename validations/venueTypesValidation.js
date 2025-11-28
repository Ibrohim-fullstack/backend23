const Joi = require("joi");

const validateVenueTypes = (venueTypes) => {
    const schema = Joi.object({
        venue_id: Joi.number().required(),
        types_id: Joi.number().required(),
    });

    return schema.validate(venueTypes);
};

module.exports = { validateVenueTypes };