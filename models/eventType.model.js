module.exports = (sequelize, DataTypes) => {
    const eventType = sequelize.define("eventType", {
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

    eventType.associate = models => {
        eventType.hasMany(models.Event, {
            foreignKey: "eventType_id",
            as: "event_type",
        })
    };

    return eventType;
};