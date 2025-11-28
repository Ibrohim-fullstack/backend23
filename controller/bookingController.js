const { TicketStatus, Cart, PaymentMethod, DeliveryMethod, Booking } = require("../models");
const { validateBooking } = require("../validations/bookingValidation");
const { Op } = require("sequelize");


exports.createBooking = async (req, res) => {
    const { error } = validateBooking(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const booking = await Booking.create(req.body);
        res.status(201).send(booking);
    } catch (error) {
        res.status(500).send(error);
    }
};


exports.getBooking = async (req, res) => {
    try {
        const booking = await Booking.findAll();
        res.status(200).send(booking);
    } catch (error) {
        res.status(500).send(err.message);
    }
};


exports.getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id, {
            include: [
                {
                    model: Cart,
                    as: "cart",
                },
                {
                    model: PaymentMethod,
                    as: "paymentMethod",
                },
                {
                    model: DeliveryMethod,
                    as: "deliveryMethod",
                },
                {
                    model: TicketStatus,
                    as: "ticketStatus",
                },
            ],
        });
        if (!booking) return res.status(404).send("booking not found");
        res.status(200).send(booking);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.updateBooking = async (req, res) => {
    const { error } = validateBooking(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    try {
        const booking = await Booking.findByPk(req.params.id);
        if (!booking) return res.status(404).send("booking not found");
        await booking.update(req.body);
        res.status(200).send(booking);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id);
        if (!booking) return res.status(404).send("booking not found");

        const bookingData = booking.toJSON();

        await booking.destroy();
        res.status(204).send(bookingData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.searchBooking = async (req, res) => {
    try {
        console.log("Query received:", req.query.query);

        const { query } = req.query;
        if (!query) {
            return res.status(400).send("Search query is required");
        }

        const booking = await Booking.findAll({
            where: {
                [Op.or]: [
                    { createdAt: { [Op.iLike]: `%${query}%` } },
                    { finished: { [Op.iLike]: `%${query}%` } },
                ],
            },
        });

        res.status(200).send(booking);

    } catch (error) {
        res.status(500).send(error.message);
    }
};