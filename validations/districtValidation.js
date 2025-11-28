const Joi = require("joi");

const validateDistrict = (distric) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        region_id: Joi.number().required(),
    });

    return schema.validate(distric);
};

module.exports = { validateDistrict };