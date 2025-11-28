module.exports = (sequelize, DataTypes) => {
    const cartItem = sequelize.define("cartItem", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        ticket_id: {
            type: DataTypes.INTEGER,
        },
        cart_id: {
            type: DataTypes.INTEGER,
        },
    });

    cartItem.associate = models => {
        cartItem.belongsTo(models.Ticket, {
            foreignKey: "ticket_id",
            as: "ticket",
        })
        cartItem.belongsTo(models.Cart, {
            foreignKey: "cart_id",
            as: "cart",
        })
    };

    return cartItem;
};