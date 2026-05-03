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

async function checkHash() {
    const identifiant = 'ktshiuma96';

    const sql = "SELECT identifiant, mot_de_passe, LENGTH(mot_de_passe) as hash_length FROM administrateurs WHERE identifiant = ?";

    db.query(sql, [identifiant], (err, results) => {
        if (err) {
            console.error('❌ Database error:', err);
            db.end();
            return;
        }

        if (results.length === 0) {
            console.error('❌ User not found');
            db.end();
            return;
        }

        const admin = results[0];
        console.log('📊 Hash Information:');
        console.log(`   User: ${admin.identifiant}`);
        console.log(`   Hash length: ${admin.hash_length}`);
        console.log(`   Full hash: [${admin.mot_de_passe}]`);
        
        db.end();
    });
}

checkHash();
