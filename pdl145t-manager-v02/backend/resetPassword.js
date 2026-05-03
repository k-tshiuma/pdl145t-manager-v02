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

async function resetPassword() {
    const identifiant = 'ktshiuma96';
    const newPassword = 'Ge@pps1234!';

    try {
        // Hash the new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        console.log('🔐 Password hashed successfully');

        // Update the database
        const sql = "UPDATE administrateurs SET mot_de_passe = ? WHERE identifiant = ?";
        
        db.query(sql, [hashedPassword, identifiant], (err, results) => {
            if (err) {
                console.error('❌ Database error:', err);
                db.end();
                return;
            }

            if (results.affectedRows === 0) {
                console.error('❌ User not found');
                db.end();
                return;
            }

            console.log('✅ Password reset successfully!');
            console.log(`   User: ${identifiant}`);
            console.log(`   New password: ${newPassword}`);
            console.log(`   New hash: ${hashedPassword}`);
            
            db.end();
        });
    } catch (err) {
        console.error('❌ Error hashing password:', err);
        db.end();
    }
}

resetPassword();
