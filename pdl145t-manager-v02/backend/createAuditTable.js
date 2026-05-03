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

async function createAuditTable() {
    try {
        console.log('🔧 Creating journal_audit table...');
        
        const sql = `
            CREATE TABLE IF NOT EXISTS journal_audit (
                id int(11) NOT NULL AUTO_INCREMENT PRIMARY KEY,
                id_administrateur int(11),
                action varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
                description TEXT COLLATE utf8mb4_unicode_ci,
                ancien_valeur JSON DEFAULT NULL,
                nouveau_valeur JSON DEFAULT NULL,
                adresse_ip varchar(45) COLLATE utf8mb4_unicode_ci,
                date_action TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        `;

        db.query(sql, (err) => {
            if (err) {
                console.error('❌ Error creating journal_audit table:', err.message);
            } else {
                console.log('✅ journal_audit table created');
            }

            // Create index
            console.log('🔧 Creating index on journal_audit...');
            db.query("CREATE INDEX idx_administrateur_date ON journal_audit(id_administrateur, date_action DESC)", (err) => {
                if (err) {
                    if (err.code === 'ER_DUP_KEY_NAME') {
                        console.log('ℹ️  Index already exists');
                    } else {
                        console.error('❌ Error creating index:', err.message);
                    }
                } else {
                    console.log('✅ Index created');
                }

                db.query("CREATE INDEX idx_action ON journal_audit(action)", (err) => {
                    if (err) {
                        if (err.code === 'ER_DUP_KEY_NAME') {
                            console.log('ℹ️  Index already exists');
                        } else {
                            console.error('❌ Error creating action index:', err.message);
                        }
                    } else {
                        console.log('✅ Action index created');
                    }

                    console.log('✅ All tables created successfully!');
                    db.end();
                });
            });
        });
    } catch (err) {
        console.error('❌ Error:', err);
        db.end();
    }
}

createAuditTable();
