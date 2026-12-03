const mysql = require('mysql2');
const bcrypt = require('bcrypt');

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

async function testLogin() {
    const identifiant = 'ktshiuma96';
    const mot_de_passe = 'Ge@pps1234!';

    const sql = "SELECT * FROM administrateurs WHERE identifiant = ? AND actif = 1";

    db.query(sql, [identifiant], async (err, results) => {
        if (err) {
            console.error('❌ Database error:', err);
            db.end();
            return;
        }

        if (results.length === 0) {
            console.error('❌ User not found or not active');
            db.end();
            return;
        }

        const admin = results[0];
        console.log('✅ User found');

        try {
            // Compare password
            const passwordMatch = await bcrypt.compare(mot_de_passe, admin.mot_de_passe);

            if (passwordMatch) {
                console.log('✅ Password matches!');
                console.log(`   Login successful for: ${admin.identifiant}`);
                console.log(`   Email: ${admin.admin_email}`);
                console.log(`   Role: ${admin.role}`);
            } else {
                console.error('❌ Password does not match');
                console.log(`   Provided password: ${mot_de_passe}`);
                console.log(`   Stored hash: ${admin.mot_de_passe}`);
            }
        } catch (err) {
            console.error('❌ Error comparing passwords:', err);
        }

        db.end();
    });
}

testLogin();
