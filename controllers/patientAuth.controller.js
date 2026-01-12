import { registerPatientService, loginPatientService } from "../services/patientAuth.service.js";
import { generateToken } from "../utils/generateToken.js";

export const register = async (req, res) => {
  try {
    const { full_name, email, phone, password } = req.body;

    if (!full_name || !email || !phone || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const patient = await registerPatientService({
      full_name,
      email,
      phone,
      password,
    });

    return res.status(201).json({
      message: "Registration successful",
      patient,
      token: generateToken(patient.id),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email & password required" });

    const patient = await loginPatientService({ email, password });

    if (!patient)
      return res.status(404).json({ message: "Invalid email or password" });

    return res.json({
      message: "Login successful",
      token: generateToken(patient.id),
      patient: {
        id: patient.id,
        full_name: patient.full_name,
        email: patient.email,
        phone: patient.phone,
      },
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};









