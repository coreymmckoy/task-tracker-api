require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());


app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "Task Tracker API is running"
    });
});


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);



// Home Route (Optional)
app.get("/", (req, res) => {
    res.send("Welcome to the Task Tracker API");
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});