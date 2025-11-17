const db = require("../config/database");

exports.getJobs = async (req, res) => {
    try {
        const pool = await db;
        const { career } = req.query;
        let query = "SELECT * FROM Jobs";
        const params = [];

        if (career) {
            query += " WHERE job_title LIKE ? ";
            params.push(`%${career}%`);
            query += " LIMIT 100";
        }

        const [rows] = await pool.query(query, params);
        res.json(rows);
    } catch (err) {
        console.error("DB ERROR:", err);
        res.status(500).send("Database Error");
    }
};
