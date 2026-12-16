const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const protect = require("./middleware/authMiddleware");
const providerRoutes = require("./routes/providerRoutes");
const adminRoutes = require("./routes/adminRoutes");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/providers", providerRoutes);
app.use("/api/admin", adminRoutes);
app.get("/api/auth/profile", protect, (req, res) => {
    res.json({
        message: "Protected route accessed successfully!",
        user: req.user
    }); 
});

app.get("/", (req, res) => {
    res.send("Welcome to SevaSetu Backend!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`SevaSetu Server running on port ${PORT}`);
    });
};

startServer();