import pool from "../config/database.js";
import { hashPassword, comparePassword } from "../utils/hashPassword.js";

export const registerPatientService = async ({ full_name, email, phone, password }) => {
  const hashed = await hashPassword(password);

  const result = await pool.query(
    `INSERT INTO patients (full_name, email, phone, password)
     VALUES ($1, $2, $3, $4)
     RETURNING id, full_name, email, phone, created_at`,
    [full_name, email, phone, hashed]
  );

  return result.rows[0];
};

export const loginPatientService = async ({ email, password }) => {
  const result = await pool.query(
    `SELECT * FROM patients WHERE email = $1`,
    [email]
  );

  if (result.rows.length === 0) return null;

  const patient = result.rows[0];
  const isValid = await comparePassword(password, patient.password);

  if (!isValid) return false;

  return patient;
};





