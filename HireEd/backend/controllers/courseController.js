const db = require("../config/database");

exports.getCourses = async (req, res) => {
    try {
        const pool = await db;
        const { course } = req.query;
        let query = "SELECT * FROM Courses";
        const params = [];

        if (course) {
            query += " WHERE course_title LIKE ? ";
            params.push(`%${course}%`);
            query += " LIMIT 100";
        }

        const [rows] = await pool.query(query, params);
        res.json(rows);
    } catch (err) {
        console.error("DB ERROR:", err);
        res.status(500).send("Database Error");
    }
};
