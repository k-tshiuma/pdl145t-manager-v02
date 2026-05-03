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

async function fixPasswordColumn() {
    try {
        // Step 1: Alter column to TEXT
        console.log('🔧 Altering mot_de_passe column to TEXT...');
        db.query("ALTER TABLE administrateurs MODIFY COLUMN mot_de_passe TEXT", (err) => {
            if (err) {
                console.error('❌ Error altering column:', err);
                db.end();
                return;
            }
            console.log('✅ Column altered to TEXT');

            // Step 2: Hash the new password
            bcrypt.hash('Ge@pps1234!', 10, (err, hashedPassword) => {
                if (err) {
                    console.error('❌ Error hashing password:', err);
                    db.end();
                    return;
                }
                console.log('🔐 Password hashed: ' + hashedPassword);
                console.log('   Length: ' + hashedPassword.length);

                // Step 3: Update the password
                db.query(
                    "UPDATE administrateurs SET mot_de_passe = ? WHERE identifiant = 'ktshiuma96'",
                    [hashedPassword],
                    (err, results) => {
                        if (err) {
                            console.error('❌ Error updating password:', err);
                            db.end();
                            return;
                        }
                        console.log('✅ Password updated successfully');
                        console.log('   User: ktshiuma96');
                        console.log('   New password: Ge@pps1234!');
                        
                        db.end();
                    }
                );
            });
        });
    } catch (err) {
        console.error('❌ Error:', err);
        db.end();
    }
}

fixPasswordColumn();
