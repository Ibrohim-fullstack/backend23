const express = require("express");
const dotenv = require("dotenv");
const { sequelize } = require("./models");
const setupSwagger = require("./swagger/swagger");
const cors = require("cors");
dotenv.config();


// ROUTES
const typesRoutes = require("./routes/typesRoutes");
const regionRoutes = require("./routes/regionRoutes");
const langRoutes = require("./routes/langRoutes");
const seatTypesRoutes = require("./routes/seatTypeRoutes");
const ticketStatusRoutes = require("./routes/ticketStatusRoutes");
const paymentMethodRoutes = require("./routes/paymentMethodRoutes");
const deliveryMethodRoutes = require("./routes/deliveryMethodRoutes");
const districtRoutes = require("./routes/districtRoutes");
const humanCategoryRoutes = require("./routes/humanCategoryRoutes");
const VenueRoutes = require("./routes/venueRoutes");
const VenuePhotoRoutes = require("./routes/venuePhotoRoutes");
const VenueTypesRoutes = require("./routes/venueTypesRoutes");
const SeatRoutes = require("./routes/seatRoutes");
const eventTypeRoutes = require("./routes/eventTypeRoutes");
const AdminRoutes = require("./routes/adminRoutes");
const CustomerRoutes = require("./routes/customerRoutes");
const EventRoutes = require("./routes/eventRoutes");
const TicketRoutes = require("./routes/ticketRoutes");
const CustomerAddressRoutes = require("./routes/customerAddressRoutes");
const CustomerCardRoutes = require("./routes/customerCardRoutes");
const CartRoutes = require("./routes/cartRoutes");
const BookingRoutes = require("./routes/bookingRoutes");
const CartItemRoutes = require("./routes/cartItemRoutes");

const app = express();

app.use(express.json());
app.use(
    cors({
        origin: "*",
    })
);

app.use("/api", typesRoutes);
app.use("/api", regionRoutes);
app.use("/api", langRoutes);
app.use("/api", seatTypesRoutes);
app.use("/api", ticketStatusRoutes);
app.use("/api", paymentMethodRoutes);
app.use("/api", deliveryMethodRoutes);
app.use("/api", districtRoutes);
app.use("/api", humanCategoryRoutes);
app.use("/api", VenueRoutes);
app.use("/api", VenuePhotoRoutes);
app.use("/api", VenueTypesRoutes);
app.use("/api", SeatRoutes);
app.use("/api", eventTypeRoutes);
app.use("/api", AdminRoutes);
app.use("/api", CustomerRoutes);
app.use("/api", EventRoutes);
app.use("/api", TicketRoutes);
app.use("/api", CustomerAddressRoutes);
app.use("/api", CustomerCardRoutes);
app.use("/api", CartRoutes);
app.use("/api", BookingRoutes);
app.use("/api", CartItemRoutes);

setupSwagger(app);

const PORT = process.env.PORT || 3000;

sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});