const pool = require('../db/pool');

// Save Detection Function
exports.saveDetection = async (req, res) => {
    try {
        // Destructure the fields from the request body
        const { userId, crop, symptoms, region, predictedDisease, treatments } = req.body;
        
        console.log(req.body);

        // SQL query without using backticks for template literals
        const query = 'INSERT INTO detection_history2 (user_id, crop_type, symptoms, region, predicted_disease, treatments) VALUES (?, ?, ?, ?, ?, ?)';

        // Values to be inserted into the database
        const values = [
            parseInt(userId), 
            crop, 
            symptoms, 
            region, 
            predictedDisease, 
            JSON.stringify(treatments)  // Ensure treatments is stringified properly
        ];

        // Insert record into the database with a callback to handle the response
        pool.query(query, values, (err, result) => {
            if (err) {
                console.error("Error saving detection:", err);
                return res.status(500).json({ error: 'Failed to save detection history' });
            }

            // Query to fetch the inserted record by its ID
            const selectQuery = 'SELECT * FROM detection_history2 WHERE id = ?';
            pool.query(selectQuery, [result.insertId], (err, insertedRecord) => {
                if (err) {
                    console.error("Error fetching inserted record:", err);
                    return res.status(500).json({ error: 'Failed to fetch inserted detection history' });
                }

                // Return the inserted record as response
                res.status(201).json(insertedRecord[0]);
            });
        });
    } catch (err) {
        console.error("Unexpected error:", err);
        res.status(500).json({ error: 'Failed to save detection history' });
    }
};

// Get User History Function
exports.getUserHistory = async (req, res) => {
    try {
        const userId = req.headers.id;

        // SQL query without using backticks for template literals
        const query = 'SELECT id, crop_type, symptoms, region, predicted_disease, treatments, detection_date FROM detection_history2 WHERE user_id = ? ORDER BY detection_date DESC';

        // Fetch the history from the database with a callback
        pool.query(query, [parseInt(userId)], (err, rows) => {
            if (err) {
                console.error("Error fetching detection history:", err);
                return res.status(500).json({ error: 'Failed to fetch detection history' });
            }

            // Send the fetched rows as the response
            res.json(rows);
        });
    } catch (err) {
        console.error("Unexpected error:", err);
        res.status(500).json({ error: 'Failed to fetch detection history' });
    }
};
