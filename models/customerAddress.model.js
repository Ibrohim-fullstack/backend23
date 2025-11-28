module.exports = (sequelize, DataTypes) => {
    const customerAddress = sequelize.define("customerAddress", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        street: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        house: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        flat: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        location: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        post_index: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        info: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        customer_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        region_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        district_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        }
    });

    customerAddress.associate = models => {
        customerAddress.belongsTo(models.Customer, {
            foreignKey: "customer_id",
            as: "customer",
        })
        customerAddress.belongsTo(models.Region, {
            foreignKey: "region_id",
            as: "region",
        })
        customerAddress.belongsTo(models.District, {
            foreignKey: "district_id",
            as: "district",
        })
    };

    // customerAddress.associate = models => {
    //     customerAddress.hasMany(models.customerAddressPhoto, {
    //         foreignKey: "customerAddress_id",
    //         as: "customerAddress_photo",
    //     })
    //     customerAddress.hasMany(models.Seat, {
    //         foreignKey: "customerAddress_id",
    //         as: "customerAddress_seat",
    //     })
    // };

    return customerAddress;
};