module.exports = (sequelize, DataTypes) => {
    const venuePhoto = sequelize.define("venuePhoto", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        venue_id: {
            type: DataTypes.INTEGER,
        },
        url: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    });

    venuePhoto.associate = models => {
        venuePhoto.belongsTo(models.Venue, {
            foreignKey: "venue_id",
            as: "venue",
        })
    };

    return venuePhoto;
};