module.exports = (sequelize, DataTypes) => {
    const Booking = sequelize.define("Booking", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        createdAt: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        finished: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        discount_coupon_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        ticket_status_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        cart_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        delivery_method_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        payment_method_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        }
    });

    Booking.associate = models => {
        Booking.belongsTo(models.deliveryMethod, {
            foreignKey: "delivery_method_id",
            as: "deliveryMethod",
        })
        Booking.belongsTo(models.paymentMethod, {
            foreignKey: "payment_method_id",
            as: "paymentMethod",
        })
        Booking.belongsTo(models.ticketStatus, {
            foreignKey: "ticket_status_id",
            as: "ticketStatus",
        })
        Booking.belongsTo(models.Cart, {
            foreignKey: "cart_id",
            as: "cart",
        })
    };

    // Booking.associate = models => {
    //     Booking.hasMany(models.BookingPhoto, {
    //         foreignKey: "Booking_id",
    //         as: "Booking_photo",
    //     })
    //     Booking.hasMany(models.Seat, {
    //         foreignKey: "Booking_id",
    //         as: "Booking_seat",
    //     })
    // };

    return Booking;
};