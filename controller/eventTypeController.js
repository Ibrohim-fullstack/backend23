const { EventType } = require("../models");
const { validateEventType } = require("../validations/eventTypeValidation");
const { Op } = require("sequelize");


exports.createEventType = async (req, res) => {
    const { error } = validateEventType(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const eventType = await EventType.create(req.body);
        res.status(201).send(eventType);
    } catch (error) {
        res.status(500).send(error);
    }
};


exports.getEventType = async (req, res) => {
    try {
        const eventType = await EventType.findAll();
        res.status(200).send(eventType);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.getEventTypeById = async (req, res) => {
    try {
        const eventType = await EventType.findByPk(req.params.id, {});
        if (!eventType) return res.status(404).send("Event Type not found");
        res.status(200).send(eventType);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.updateEventType = async (req, res) => {
    const { error } = validateEventType(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    try {
        const eventType = await EventType.findByPk(req.params.id);
        if (!eventType) return res.status(404).send("Event Type not found");
        await eventType.update(req.body);
        res.status(200).send(eventType);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.deleteEventType = async (req, res) => {
    try {
        const eventType = await EventType.findByPk(req.params.id);
        if (!eventType) return res.status(404).send("Event Type not found");

        const eventTypeData = eventType.toJSON();

        await eventType.destroy();
        res.status(204).send(eventTypeData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.searchEventType = async (req, res) => {
    try {
        console.log("Query received:", req.query.query);

        const { query } = req.query;
        if (!query) {
            return res.status(400).send("Search query is required");
        }

        const eventType = await EventType.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                ],
            },
        });

        res.status(200).send(eventType);

    } catch (error) {
        res.status(500).send(error.message);
    }
};