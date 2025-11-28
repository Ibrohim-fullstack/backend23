module.exports = (sequelize, DataTypes) => {
    const paymentMethod = sequelize.define("paymentMethod", {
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

    paymentMethod.associate = models => {
        paymentMethod.hasMany(models.Booking, {
            foreignKey: "payment_method_id",
            as: "payment_booking",
        })
    };

    return paymentMethod;
};