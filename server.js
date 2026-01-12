import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import patientAuthRoutes from "./routes/patientAuth.route.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Base route
app.use("/api/patient", patientAuthRoutes);

app.get("/", (req, res) => {
  res.send("API Running...");
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT}`);
});

