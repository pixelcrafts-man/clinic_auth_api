const pool = require("../config/database");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

// =============================
// REGISTER PATIENT
// =============================
exports.registerPatient = async (req, res) => {
    try {
        const { full_name, email, mobile, password } = req.body;

        if (!full_name || !email || !password) {
            return res.status(400).json({ message: "Missing fields" });
        }

        // Check if email exists
        const exists = await pool.query(
            "SELECT * FROM patients WHERE email = $1",
            [email]
        );

        if (exists.rows.length > 0) {
            return res.status(400).json({ message: "Email already exists" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert patient
        const newPatient = await pool.query(
            "INSERT INTO patients (full_name, email, mobile, password) VALUES ($1, $2, $3, $4) RETURNING id, full_name, email, mobile",
            [full_name, email, mobile, hashedPassword]
        );

        const token = generateToken(newPatient.rows[0].id);

        return res.status(201).json({
            message: "Patient registered successfully",
            patient: newPatient.rows[0],
            token,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
};

// =============================
// LOGIN PATIENT
// =============================
exports.loginPatient = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check user exist
        const user = await pool.query(
            "SELECT * FROM patients WHERE email = $1",
            [email]
        );

        if (user.rows.length === 0) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.rows[0].password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const token = generateToken(user.rows[0].id);

        return res.status(200).json({
            message: "Login successful",
            user: {
                id: user.rows[0].id,
                full_name: user.rows[0].full_name,
                email: user.rows[0].email,
                mobile: user.rows[0].mobile
            },
            token,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
};


