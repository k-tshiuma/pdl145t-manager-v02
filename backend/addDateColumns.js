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

async function addDateColumns() {
    try {
        // Step 1: Add date_creation column
        console.log('🔧 Adding date_creation column...');
        db.query("ALTER TABLE administrateurs ADD COLUMN date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP", (err) => {
            if (err) {
                if (err.code === 'ER_DUP_FIELDNAME') {
                    console.log('ℹ️  date_creation column already exists');
                } else {
                    console.error('❌ Error adding date_creation:', err.message);
                }
            } else {
                console.log('✅ date_creation column added');
            }

            // Step 2: Add date_modification column
            console.log('🔧 Adding date_modification column...');
            db.query("ALTER TABLE administrateurs ADD COLUMN date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP", (err) => {
                if (err) {
                    if (err.code === 'ER_DUP_FIELDNAME') {
                        console.log('ℹ️  date_modification column already exists');
                    } else {
                        console.error('❌ Error adding date_modification:', err.message);
                    }
                } else {
                    console.log('✅ date_modification column added');
                }

                // Step 3: Update dates for the user we just modified
                console.log('🔧 Updating dates for ktshiuma96...');
                db.query(
                    "UPDATE administrateurs SET date_modification = NOW() WHERE identifiant = 'ktshiuma96'",
                    (err) => {
                        if (err) {
                            console.error('❌ Error updating dates:', err.message);
                        } else {
                            console.log('✅ Dates updated for ktshiuma96');
                        }
                        
                        // Verify the changes
                        db.query(
                            "SELECT id, identifiant, date_creation, date_modification FROM administrateurs WHERE identifiant = 'ktshiuma96'",
                            (err, results) => {
                                if (err) {
                                    console.error('❌ Error verifying:', err.message);
                                } else {
                                    console.log('📊 Updated user info:');
                                    console.log(results[0]);
                                }
                                db.end();
                            }
                        );
                    }
                );
            });
        });
    } catch (err) {
        console.error('❌ Error:', err);
        db.end();
    }
}

addDateColumns();
