module.exports = (sequelize, DataTypes) => {
    const customerCard = sequelize.define("customerCard", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        number: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        year: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        month: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
        is_main: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
        customer_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        }
    });

    customerCard.associate = models => {
        customerCard.belongsTo(models.Customer, {
            foreignKey: "customer_id",
            as: "customer",
        })
    };

    // customerCard.associate = models => {
    //     customerCard.hasMany(models.Ticket, {
    //         foreignKey: "customerCard_id",
    //         as: "customerCard_ticket",
    //     })
    // };

    return customerCard;
};