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

// Check if user exists
const sql = "SELECT id, identifiant, admin_email, role, mot_de_passe FROM administrateurs WHERE identifiant='ktshiuma96'";

db.query(sql, (err, results) => {
    if (err) {
        console.error('❌ Database error:', err);
    } else {
        if (results.length === 0) {
            console.log('❌ User not found in database');
        } else {
            const user = results[0];
            console.log('✅ User found in database:');
            console.log(`   ID: ${user.id}`);
            console.log(`   Identifiant: ${user.identifiant}`);
            console.log(`   Email: ${user.admin_email}`);
            console.log(`   Role: ${user.role}`);
            console.log(`   Password hash: ${user.mot_de_passe.substring(0, 20)}...`);
        }
    }
    db.end();
});
