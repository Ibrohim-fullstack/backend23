const { Admin } = require("../models");
const { validateAdmin } = require("../validations/adminValidation");
const { Op } = require("sequelize");

const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");


exports.createAdmin = async (req, res) => {
    const { error } = validateAdmin(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const admin = await Admin.create(req.body);
        res.status(201).send(admin);
    } catch (error) {
        res.status(500).send(error);
    }
};


exports.getAdmin = async (req, res) => {
    try {
        const admin = await Admin.findAll();
        res.status(200).send(admin);
    } catch (error) {
        res.status(500).send(err.message);
    }
};


exports.getAdminById = async (req, res) => {
    try {
        const admin = await Admin.findByPk(req.params.id, {});
        if (!admin) return res.status(404).send("admin not found");
        res.status(200).send(admin);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.updateAdmin = async (req, res) => {
    const { error } = validateAdmin(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    try {
        const admin = await Admin.findByPk(req.params.id);
        if (!admin) return res.status(404).send("admin not found");
        await admin.update(req.body);
        res.status(200).send(admin);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.deleteAdmin = async (req, res) => {
    try {
        const admin = await Admin.findByPk(req.params.id);
        if (!admin) return res.status(404).send("admin not found");

        const adminData = admin.toJSON();

        await admin.destroy();
        res.status(204).send(adminData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.searchAdmin = async (req, res) => {
    try {
        console.log("Query received:", req.query.query);

        const { query } = req.query;
        if (!query) {
            return res.status(400).send("Search query is required");
        }

        const admin = await Admin.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { login: { [Op.iLike]: `%${query}%` } }
                ],
            },
        });

        res.status(200).send(admin);

    } catch (error) {
        res.status(500).send(error.message);
    }
};



exports.loginAdmin = async (req, res) => {
    const { login, password } = req.body;

    if (!login || !password) {
        return res.status(400).send("Login and password are required");
    }

    try {
        const admin = await Admin.findOne({ where: { login, is_active: true } });

        if (!admin) {
            return res.status(404).send("Admin not found or inactive");
        }

        const isMatch = await bcrypt.compare(password, admin.hashed_password);

        if (!isMatch) {
            return res.status(401).send("Incorrect password");
        }

        const token = jwt.sign(
            {
                id: admin.id,
                login: admin.login,
                is_creator: admin.is_creator,
            },
            process.env.JWT_SECRET || "SECRET_KEY",
            { expiresIn: "7d" }
        );

        res.status(200).send({
            message: "Login successful",
            token,
            admin: {
                id: admin.id,
                name: admin.name,
                login: admin.login,
                is_creator: admin.is_creator,
            }
        });
    } catch (error) {
        res.status(500).send(error.message);
    }
};