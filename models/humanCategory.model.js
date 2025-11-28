module.exports = (sequelize, DataTypes) => {
    const humanCategory = sequelize.define("humanCategory", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        start_age: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        finish_age: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        gender: {
            type: DataTypes.ENUM("Erkak", "Ayol"),
            allowNull: false,
        }
    });

    humanCategory.associate = models => {
        humanCategory.hasMany(models.Event, {
            foreignKey: "humanCategory_id",
            as: "event_humanCategory",
        })
    };

    return humanCategory;
};