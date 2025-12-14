const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

// route imports
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/user");
const postRoutes = require("./routes/post");


// global middlewares
app.use(cors());
app.use(express.json());

// database connection
mongoose
  .connect("mongodb://127.0.0.1:27017/instagram-mini")
  .then(() => console.log("✅ MongoDB connected"));
  

// Route registration
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

// Server start
const PORT = 8080;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
