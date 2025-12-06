const db = require("../config/database");

exports.getUsers = async (req, res) => {
    try {
        const { email, password } = req.query
        const pool = await db;

        const sql = `SELECT * FROM Users WHERE email = ? AND password = ? LIMIT 1`;
        const [rows] = await pool.query(sql, [email,password]);
        return res.json(rows);
    } catch (err) {
        console.error("DB ERROR:", err);
        res.status(500).send("Database Error");
    }
};

exports.createUser = async (req, res) => {
    try {
        const { user_name, email, major, degree, password } = req.body;

        // Basic validation (optional but recommended)
        if (!user_name || !email) {
            return res.status(400).json({ message: "user_name and email are required" });
        }

        const pool = await db;

        const sql = `
            INSERT INTO Users (user_name, email, major, degree, password)
            VALUES (?, ?, ?, ?, ?)
        `;

        const [result] = await pool.query(sql, [
            user_name,
            email,
            major ?? null,
            degree ?? null,
            password
        ]);

        res.status(201).json({
            message: "User created successfully",
            user_id: result.insertId
        });

    } catch (err) {
        console.error("DB ERROR:", err);
        res.status(500).send("Database Error");
    }
};

// delete by id
exports.deleteUser = async (req, res) => {
    try {
    const { user_id, email } = req.body;
    if (!user_id && !email) {
    return res.status(400).json({ message: "email is required" });
    }

    const pool = await db;
    const sql = "DELETE FROM Users WHERE email = ?";

    const [result] = await pool.query(sql, email);
    if (result.affectedRows === 0) {
    return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted" });
} catch (err) {
    console.error("DB ERROR:", err);
    res.status(500).send("Database Error");
}
};
