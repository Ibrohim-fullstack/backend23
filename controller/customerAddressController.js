const { CustomerAddress, Customer, Region, District } = require("../models");
const { validateCustomerAddress } = require("../validations/customerAddressValidation");
const { Op } = require("sequelize");


exports.createCustomerAddress = async (req, res) => {
    const { error } = validateCustomerAddress(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const customerAddress = await CustomerAddress.create(req.body);
        res.status(201).send(customerAddress);
    } catch (error) {
        res.status(500).send(error);
    }
};


exports.getCustomerAddress = async (req, res) => {
    try {
        const customerAddress = await CustomerAddress.findAll();
        res.status(200).send(customerAddress);
    } catch (error) {
        res.status(500).send(err.message);
    }
};


exports.getCustomerAddressById = async (req, res) => {
    try {
        const customerAddress = await CustomerAddress.findByPk(req.params.id, {
            include: [
                {
                    model: Customer,
                    as: "customer",
                },
                {
                    model: Region,
                    as: "region",
                },
                {
                    model: District,
                    as: "district",
                }
            ],
        });
        if (!customerAddress) return res.status(404).send("customerAddress not found");
        res.status(200).send(customerAddress);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.updateCustomerAddress = async (req, res) => {
    const { error } = validateCustomerAddress(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    try {
        const customerAddress = await CustomerAddress.findByPk(req.params.id);
        if (!customerAddress) return res.status(404).send("customerAddress not found");
        await customerAddress.update(req.body);
        res.status(200).send(customerAddress);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.deleteCustomerAddress = async (req, res) => {
    try {
        const customerAddress = await CustomerAddress.findByPk(req.params.id);
        if (!customerAddress) return res.status(404).send("customerAddress not found");

        const customerAddressData = customerAddress.toJSON();

        await customerAddress.destroy();
        res.status(204).send(customerAddressData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.searchCustomerAddress = async (req, res) => {
    try {
        console.log("Query received:", req.query.query);

        const { query } = req.query;
        if (!query) {
            return res.status(400).send("Search query is required");
        }

        const customerAddress = await CustomerAddress.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { street: { [Op.iLike]: `%${query}%` } },
                    { house: { [Op.iLike]: `%${query}%` } },
                    { location: { [Op.iLike]: `%${query}%` } },
                    { post_index: { [Op.iLike]: `%${query}%` } },
                    { info: { [Op.iLike]: `%${query}%` } },
                ],
            },
        });

        res.status(200).send(customerAddress);

    } catch (error) {
        res.status(500).send(error.message);
    }
};