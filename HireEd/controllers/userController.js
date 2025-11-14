const db = require("../config/database");

exports.getUsers = async (req, res) => {
    try {
        const pool = await db;
        const [rows] = await pool.query("SELECT COUNT(*) FROM users");
        res.json(rows);
    } catch (err) {
        console.error("DB ERROR:", err);
        res.status(500).send("Database Error");
    }
};
