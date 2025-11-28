module.exports = (sequelize, DataTypes) => {
    const Event = sequelize.define("Event", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        photo: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        start_date: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        start_time: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        finish_date: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        finish_time: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        info: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        release_date: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        event_type_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        human_category_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        venue_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        lang_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        }
    });

    Event.associate = models => {
        Event.belongsTo(models.eventType, {
            foreignKey: "event_type_id",
            as: "eventType",
        })
        Event.belongsTo(models.humanCategory, {
            foreignKey: "human_category_id",
            as: "humanCategory",
        })
        Event.belongsTo(models.Venue, {
            foreignKey: "venue_id",
            as: "venue",
        })
        Event.belongsTo(models.Lang, {
            foreignKey: "lang_id",
            as: "lang",
        })
        Event.hasMany(models.Ticket, {
            foreignKey: "event_id",
            as: "event_ticket",
        })
    };

    // Event.associate = models => {
    //     Event.hasMany(models.Ticket, {
    //         foreignKey: "event_id",
    //         as: "event_ticket",
    //     })
    // };

    return Event;
};