const { DeliveryMethod } = require("../models");
const { validateDeliveryMethod } = require("../validations/deliveryMethodValidation");
const { Op } = require("sequelize");


exports.createDeliveryMethod = async (req, res) => {
    const { error } = validateDeliveryMethod(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const deliveryMethod = await DeliveryMethod.create(req.body);
        res.status(201).send(deliveryMethod);
    } catch (error) {
        res.status(500).send(error);
    }
};


exports.getDeliveryMethod = async (req, res) => {
    try {
        const deliveryMethod = await DeliveryMethod.findAll();
        res.status(200).send(deliveryMethod);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.getDeliveryMethodById = async (req, res) => {
    try {
        const deliveryMethod = await DeliveryMethod.findByPk(req.params.id, {});
        if (!deliveryMethod) return res.status(404).send("Payment Method not found");
        res.status(200).send(deliveryMethod);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.updateDeliveryMethod = async (req, res) => {
    const { error } = validateDeliveryMethod(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    try {
        const deliveryMethod = await DeliveryMethod.findByPk(req.params.id);
        if (!deliveryMethod) return res.status(404).send("Payment Method not found");
        await deliveryMethod.update(req.body);
        res.status(200).send(deliveryMethod);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.deleteDeliveryMethod = async (req, res) => {
    try {
        const deliveryMethod = await DeliveryMethod.findByPk(req.params.id);
        if (!deliveryMethod) return res.status(404).send("Payment Method not found");

        const deliveryMethodData = deliveryMethod.toJSON();

        await deliveryMethod.destroy();
        res.status(204).send(deliveryMethodData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.searchDeliveryMethod = async (req, res) => {
    try {
        console.log("Query received:", req.query.query);

        const { query } = req.query;
        if (!query) {
            return res.status(400).send("Search query is required");
        }

        const deliveryMethod = await DeliveryMethod.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                ],
            },
        });

        res.status(200).send(deliveryMethod);

    } catch (error) {
        res.status(500).send(error.message);
    }
};