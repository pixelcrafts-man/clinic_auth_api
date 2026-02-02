import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import patientAuthRoutes from "./routes/patientAuth.route.js";

dotenv.config();

const app = express();

app.use(cors()); // Filhal sab allow karega (Production ke liye specific domain daal sakte hain)
app.use(express.json());

app.use("/api/patient", patientAuthRoutes);

app.get("/", (req, res) => {
  res.send("API is running perfectly on VPS!");
});

const PORT = process.env.PORT || 5000; // Agar .env mein PORT nahi mila toh 5000 use karega

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running successfully on port ${PORT}`);
});

