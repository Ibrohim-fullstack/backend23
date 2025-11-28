const { VenueTypes, Venue, Types } = require("../models");
const { validateVenueTypes } = require("../validations/venueTypesValidation");


exports.createVenueTypes = async (req, res) => {
    const { error } = validateVenueTypes(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const venueTypes = await VenueTypes.create(req.body);
        res.status(201).send(venueTypes);
    } catch (error) {
        res.status(500).send(error);
    }
};


exports.getVenueTypes = async (req, res) => {
    try {
        const venueTypes = await VenueTypes.findAll();
        res.status(200).send(venueTypes);
    } catch (error) {
        res.status(500).send(err.message);
    }
};


exports.getVenueTypesById = async (req, res) => {
    try {
        const venueTypes = await VenueTypes.findByPk(req.params.id, {
            include: [
                {
                    model: Venue,
                    as: "venue",
                },
                {
                    model: Types,
                    as: "types",
                },
            ],
        });
        if (!venueTypes) return res.status(404).send("venueTypes not found");
        res.status(200).send(venueTypes);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.updateVenueTypes = async (req, res) => {
    const { error } = validateVenueTypes(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    try {
        const venueTypes = await VenueTypes.findByPk(req.params.id);
        if (!venueTypes) return res.status(404).send("venueTypes not found");
        await venueTypes.update(req.body);
        res.status(200).send(venueTypes);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.deleteVenueTypes = async (req, res) => {
    try {
        const venueTypes = await VenueTypes.findByPk(req.params.id);
        if (!venueTypes) return res.status(404).send("venueTypes not found");

        const venueTypesData = venueTypes.toJSON();

        await venueTypes.destroy();
        res.status(204).send(venueTypesData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};