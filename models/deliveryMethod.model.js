module.exports = (sequelize, DataTypes) => {
    const deliveryMethod = sequelize.define("deliveryMethod", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        }
    });

    deliveryMethod.associate = models => {
        deliveryMethod.hasMany(models.Booking, {
            foreignKey: "delivery_method_id",
            as: "delivery_booking",
        })
    };

    return deliveryMethod;
};