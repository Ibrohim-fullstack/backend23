const { TicketStatus } = require("../models");
const { validateTicketStatus } = require("../validations/ticketStatusValidation");
const { Op } = require("sequelize");


exports.createTicketStatus = async (req, res) => {
    const { error } = validateTicketStatus(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const ticketStatus = await TicketStatus.create(req.body);
        res.status(201).send(ticketStatus);
    } catch (error) {
        res.status(500).send(error);
    }
};


exports.getTicketStatus = async (req, res) => {
    try {
        const ticketStatus = await TicketStatus.findAll();
        res.status(200).send(ticketStatus);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.getTicketStatusById = async (req, res) => {
    try {
        const ticketStatus = await TicketStatus.findByPk(req.params.id, {});
        if (!ticketStatus) return res.status(404).send("ticketStatus not found");
        res.status(200).send(ticketStatus);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.updateTicketStatus = async (req, res) => {
    const { error } = validateTicketStatus(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    try {
        const ticketStatus = await TicketStatus.findByPk(req.params.id);
        if (!ticketStatus) return res.status(404).send("ticketStatus not found");
        await ticketStatus.update(req.body);
        res.status(200).send(ticketStatus);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.deleteTicketStatus = async (req, res) => {
    try {
        const ticketStatus = await TicketStatus.findByPk(req.params.id);
        if (!ticketStatus) return res.status(404).send("ticketStatus not found");

        const ticketStatusData = ticketStatus.toJSON();

        await ticketStatus.destroy();
        res.status(204).send(ticketStatusData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.searchTicketStatus = async (req, res) => {
    try {
        console.log("Query received:", req.query.query);

        const { query } = req.query;
        if (!query) {
            return res.status(400).send("Search query is required");
        }

        const ticketStatus = await TicketStatus.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                ],
            },
        });

        res.status(200).send(ticketStatus);

    } catch (error) {
        res.status(500).send(error.message);
    }
};