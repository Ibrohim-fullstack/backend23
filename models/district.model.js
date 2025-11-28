module.exports = (sequelize, DataTypes) => {
    const District = sequelize.define("District", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        region_id: {
            type: DataTypes.INTEGER,
        }
    });

    // District.associate = models => {
    //     District.belongsTo(models.Region, {
    //         foreignKey: "region_id",
    //         as: "region",
    //     })
    // };

    District.associate = models => {
        District.belongsTo(models.Region, {
            foreignKey: "region_id",
            as: "region",
        })
        District.hasMany(models.Venue, {
            foreignKey: "district_id",
            as: "venue_district",
        })
        District.hasMany(models.customerAddress, {
            foreignKey: "district_id",
            as: "customer_district",
        })
    };

    return District;
};