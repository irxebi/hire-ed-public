// const db = require("../config/database");
// exports.getJobs = async (req, res) => {
//     try {
//         const pool = await db;
//         const { career } = req.query;

//         if (!career) {
//             return res.status(400).json({ error: "Missing career query" });
//         }

//         const query = `
//             SELECT c.course_id,
//                    c.course_title,
//                    COUNT(s.skill_name) AS matched_skills
//             FROM Courses c
//             JOIN Skills s ON c.course_id = s.course_id
//             WHERE s.skill_name IN (
//                 SELECT skill_name
//                 FROM Skills
//                 WHERE job_id = (
//                     SELECT job_id
//                     FROM Jobs
//                     WHERE job_title LIKE ?
//                     LIMIT 1
//                 )
//             )
//             GROUP BY c.course_id, c.course_title
//             ORDER BY matched_skills DESC
//             LIMIT 15;
//         `;

//         const params = [`%${career}%`];

//         const [rows] = await pool.query(query, params);

//         res.json(rows);
//     } catch (err) {
//         console.error("DB ERROR:", err);
//         res.status(500).send("Database Error");
//     }
// };

const db = require("../config/database");
exports.getJobs = async (req, res) => {
    try {
        const pool = await db;
        const { career } = req.query;

        if (!career) return res.status(400).json({ error: "Missing career query" });

        const tokens = career.trim().split(/\s+/);
        const likeClauses = tokens.map(() => "job_title LIKE ?");
        const likeParams = tokens.map(t => `%${t}%`);

        // get ALL matching job IDs
        const jobQuery = `
            SELECT job_id, job_title
            FROM Jobs
            WHERE ${likeClauses.join(" AND ")}
        `;

        const [jobs] = await pool.query(jobQuery, likeParams);

        if (jobs.length === 0) return res.json([]);

        const jobIds = jobs.map(j => j.job_id);
        const placeholders = jobIds.map(() => "?").join(", ");

        const courseQuery = `
            SELECT c.course_id,
                    c.course_title,
                    COUNT(s.skill_name) AS matched_skills
            FROM Courses c
            JOIN Skills s ON c.course_id = s.course_id
            WHERE s.skill_name IN (
                SELECT skill_name 
                FROM Skills
                WHERE job_id IN (${placeholders})
            )
            GROUP BY c.course_id, c.course_title
            ORDER BY matched_skills DESC
            LIMIT 15;
        `;

        const [courses] = await pool.query(courseQuery, jobIds);

        res.json(courses);
    } catch (err) {
        console.error("DB ERROR:", err);
        res.status(500).send("Database Error");
    }
};


exports.updateCourseAndRecommendJobs = async (req, res) => {
    try {
        const { user_id, course_id } = req.body;
        if (!user_id || !course_id) return res.status(400).json({ message: "user_id and course_id are required" });

        const pool = await db;

        const [results] = await pool.query(
            "CALL sp_UpdateCourseStatusAndRecommendJobs(?, ?)",
            [user_id, course_id]
        );

        const skillAlignment = results?.[0] || [];
        const topJobs = results?.[1] || []; 

        res.json({ skillAlignment, topJobs });
        } catch (err) {
        console.error("DB ERROR:", err);
        res.status(500).send("Database Error");
        }
};