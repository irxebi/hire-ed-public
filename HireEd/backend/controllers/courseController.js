const db = require("../config/database");

exports.getCourses = async (req, res) => {
    try {
        const pool = await db;
        const [rows] = await pool.query("SELECT * FROM Courses LIMIT 100");
        res.json(rows);
    } catch (err) {
        console.error("DB ERROR:", err);
        res.status(500).send("Database Error");
    }
};
