const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const Types = require("./types.model")(sequelize, Sequelize);
const Region = require("./region.model")(sequelize, Sequelize);
const Lang = require("./lang.model")(sequelize, Sequelize);
const SeatType = require("./seatType.model")(sequelize, Sequelize);
const TicketStatus = require("./ticketStatus.model")(sequelize, Sequelize);
const PaymentMethod = require("./paymentMethod.model")(sequelize, Sequelize);
const DeliveryMethod = require("./deliveryMethod.model")(sequelize, Sequelize);
const District = require("./district.model")(sequelize, Sequelize);
const HumanCategory = require("./humanCategory.model")(sequelize, Sequelize);
const Venue = require("./venue.model")(sequelize, Sequelize);
const VenuePhoto = require("./venuePhoto.model")(sequelize, Sequelize);
const VenueTypes = require("./venueTypes.model")(sequelize, Sequelize);
const Seat = require("./seat.model")(sequelize, Sequelize);
const EventType = require("./eventType.model")(sequelize, Sequelize);
const Admin = require("./admin.model")(sequelize, Sequelize);
const Customer = require("./customer.model")(sequelize, Sequelize);
const Event = require("./event.model")(sequelize, Sequelize);
const Ticket = require("./ticket.model")(sequelize, Sequelize);
const CustomerAddress = require("./customerAddress.model")(sequelize, Sequelize);
const CustomerCard = require("./customerCard.model")(sequelize, Sequelize);
const Cart = require("./cart.model")(sequelize, Sequelize);
const Booking = require("./booking.model")(sequelize, Sequelize);
const CartItem = require("./cartItem.model")(sequelize, Sequelize);

Region.associate(sequelize.models);
District.associate(sequelize.models);
Venue.associate(sequelize.models);
VenuePhoto.associate(sequelize.models);
VenueTypes.associate(sequelize.models);
SeatType.associate(sequelize.models);
Seat.associate(sequelize.models);
Customer.associate(sequelize.models);
Lang.associate(sequelize.models);
HumanCategory.associate(sequelize.models);
EventType.associate(sequelize.models);
Event.associate(sequelize.models);
Ticket.associate(sequelize.models);
TicketStatus.associate(sequelize.models);
CustomerAddress.associate(sequelize.models);
CustomerCard.associate(sequelize.models);
Cart.associate(sequelize.models);
Booking.associate(sequelize.models);
PaymentMethod.associate(sequelize.models);
DeliveryMethod.associate(sequelize.models);
CartItem.associate(sequelize.models);

module.exports = {
    Types, Region, Lang, SeatType, TicketStatus, PaymentMethod,
    DeliveryMethod, District, HumanCategory, Venue, VenuePhoto,
    VenueTypes, Seat, EventType, Admin, Customer, Event, Ticket,
    CustomerAddress, CustomerCard, Cart, Booking, CartItem, sequelize
};