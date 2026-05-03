const dns = require('node:dns');
const path = require('node:path');

dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const backendEnvPath = path.resolve(__dirname, ".env");
const rootBackendEnvPath = path.resolve(process.cwd(), "backend", ".env");

require("dotenv").config({ path: backendEnvPath, override: true });

if (!process.env.MONGO_URI) {
  require("dotenv").config({ path: rootBackendEnvPath, override: true });
}

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));

if (!process.env.MONGO_URI) {
  console.error("MONGO_URI is missing. Check backend/.env.");
} else {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      console.log("DB Connected");
    })
    .catch(err => {
      console.error("DB Connection Error:", err);
      console.error("Server is running, but Atlas is not reachable yet.");
    });
}