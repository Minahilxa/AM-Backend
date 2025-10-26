require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");

const contactRoutes = require("./routes/contact");

const app = express();
const PORT = process.env.PORT || 5037;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("MONGO_URI not set in .env");
  process.exit(1);
}

// connect to DB
connectDB(MONGO_URI);

// middlewares
app.use(helmet());
app.use(express.json());

// cors: allow your frontend origin, or allow all (dev)
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "*";
app.use(
  cors({
    origin: CLIENT_ORIGIN,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// rate limiter for contact endpoint
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // limit each IP to 10 requests per windowMs
  message: { ok: false, error: "Too many requests, try again later." },
});

app.use("/api/contact", limiter);

// routes
app.use("/api/contact", contactRoutes);

// health
app.get("/api/health", (req, res) => res.json({ ok: true, status: "up" }));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
