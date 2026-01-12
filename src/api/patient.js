// src/api/patient.js
import api from "./api";

// 🔹 Register Patient
export const registerPatient = async (formData) => {
  try {
    const response = await api.post("/patient/register", formData);
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Something went wrong" };
  }
};

// 🔹 Login Patient (email + password)
export const loginPatient = async (formData) => {
  try {
    const response = await api.post("/patient/login", formData);
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Invalid credentials" };
  }
};
