const mysql = require('mysql2');

// Database connection
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'pdl145territoires',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Check if actif column exists, if not add it
const checkAndAddColumn = `
    ALTER TABLE administrateurs
    ADD COLUMN IF NOT EXISTS actif BOOLEAN DEFAULT 1;
`;

db.query(checkAndAddColumn, (err, result) => {
    if (err) {
        console.error('❌ Error:', err.message);
    } else {
        console.log('✅ Column actif added or already exists');
    }
    db.end();
});
