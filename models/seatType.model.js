module.exports = (sequelize, DataTypes) => {
    const seatType = sequelize.define("seatType", {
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

    seatType.associate = models => {
        seatType.hasMany(models.Seat, {
            foreignKey: "seat_type_id",
            as: "seatType",
        })
    };

    return seatType;
};