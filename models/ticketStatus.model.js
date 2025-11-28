module.exports = (sequelize, DataTypes) => {
    const ticketStatus = sequelize.define("ticketStatus", {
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

    ticketStatus.associate = models => {
        ticketStatus.hasMany(models.Ticket, {
            foreignKey: "ticket_status_id",
            as: "ticket_status",
        })
        ticketStatus.hasMany(models.Cart, {
            foreignKey: "ticket_status_id",
            as: "ticketStatus",
        })
    };

    return ticketStatus;
};