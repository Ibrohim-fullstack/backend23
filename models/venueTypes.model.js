module.exports = (sequelize, DataTypes) => {
    const venueTypes = sequelize.define("venueTypes", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        venue_id: {
            type: DataTypes.INTEGER,
        },
        types_id: {
            type: DataTypes.INTEGER,
        },
    });

    venueTypes.associate = models => {
        venueTypes.belongsTo(models.Venue, {
            foreignKey: "venue_id",
            as: "venue",
        })
        venueTypes.belongsTo(models.Types, {
            foreignKey: "types_id",
            as: "types",
        })
    };

    return venueTypes;
};