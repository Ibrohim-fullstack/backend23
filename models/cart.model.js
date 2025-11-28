module.exports = (sequelize, DataTypes) => {
    const Cart = sequelize.define("Cart", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        createdAt: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        finishedAt: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        customer_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        ticket_status_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    });

    // Cart.associate = models => {
    //     Cart.belongsTo(models.Customer, {
    //         foreignKey: "customer_id",
    //         as: "customer",
    //     })
    //     Cart.belongsTo(models.ticketStatus, {
    //         foreignKey: "ticket_status_id",
    //         as: "ticketStatus",
    //     })
    // };

    Cart.associate = models => {
        Cart.belongsTo(models.Customer, {
            foreignKey: "customer_id",
            as: "customer",
        })
        Cart.belongsTo(models.ticketStatus, {
            foreignKey: "ticket_status_id",
            as: "ticketStatus",
        })
        Cart.hasMany(models.Booking, {
            foreignKey: "cart_id",
            as: "cart_booking",
        })
        Cart.hasMany(models.cartItem, {
            foreignKey: "cart_id",
            as: "cart_item",
        })
    };

    return Cart;
};