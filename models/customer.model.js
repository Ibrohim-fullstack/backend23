const bcrypt = require("bcrypt");

module.exports = (sequelize, DataTypes) => {
    const Customer = sequelize.define("Customer", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        first_name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        last_name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        hashed_password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        birth_date: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        gender: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        lang_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        }
    });

    Customer.beforeSave(async (customer, options) => {
        if (customer.changed("hashed_password")) {
            customer.hashed_password = await bcrypt.hash(customer.hashed_password, 10);
        }
    });

    // Customer.associate = models => {
    //     Customer.belongsTo(models.Lang, {
    //         foreignKey: "lang_id",
    //         as: "lang",
    //     })
    // };

    Customer.associate = models => {
        Customer.belongsTo(models.Lang, {
            foreignKey: "lang_id",
            as: "lang",
        })
        Customer.hasMany(models.customerAddress, {
            foreignKey: "customer_id",
            as: "Customer_Address",
        })
        Customer.hasMany(models.customerCard, {
            foreignKey: "customer_id",
            as: "Customer_Card",
        })
        Customer.hasMany(models.Cart, {
            foreignKey: "customer_id",
            as: "Customer_Cart",
        })
    };

    return Customer;
};