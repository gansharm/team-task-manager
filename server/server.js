const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const taskRoutes = require("./routes/taskRoutes");
const dashboardRoutes =
require("./routes/dashboardRoutes");
const projectRoutes = require("./routes/projectRoutes");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");

const app = express();
app.use("/api/projects",projectRoutes);
app.use(cors());
app.use(express.json());
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/auth", authRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));
app.use("/api/tasks", taskRoutes);
app.get("/", (req, res) => {
  res.send("Server Running");
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});