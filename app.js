// const express = require("express");
// const morgan = require("morgan");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const routes = require("./operations/routes");

// require("dotenv").config();

// const app = express();

// // Middlewares
// app.use(express.json());
// app.use(morgan("dev"));
// app.use(cors());

// // Routes
// routes(app);

// module.exports = app;



const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./config/db");
const routes = require("./operations/routes");

require("dotenv").config();

const app = express();

// Middlewares
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

// ✅ Health check route
app.get("/", (req, res) => {
  res.status(200).json({ status: "ok", message: "Health check passed" });
});

// Routes
routes(app);

module.exports = app;
