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

async function addUser() {
    try {
        const userData = {
            identite_nationale: '327086583',
            prenom: 'Patrick',
            nom: 'KAPUYA',
            post_nom: 'TSHIUMA',
            admin_email: 'ktshiuma96@gmail.com',
            identifiant: 'ktshiuma96',
            mot_de_passe: 'Hell0G@pps123!',
            role: 'Super administrateur',
            adresse: 'Khasdai 5, Holon, Israel',
            telephone: '+972544385289'
        };

        // Hash password
        const hashedPassword = await bcrypt.hash(userData.mot_de_passe, 10);

        // Insert user
        const sql = `
            INSERT INTO administrateurs 
            (identite_nationale, prenom, nom, post_nom, admin_email, identifiant, mot_de_passe, role, adresse, telephone)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                userData.identite_nationale,
                userData.prenom,
                userData.nom,
                userData.post_nom,
                userData.admin_email,
                userData.identifiant,
                hashedPassword,
                userData.role,
                userData.adresse,
                userData.telephone
            ],
            (err, result) => {
                if (err) {
                    console.error('❌ Erreur lors de l\'insertion:', err);
                    if (err.code === 'ER_DUP_ENTRY') {
                        console.error('Cet identifiant, email ou identité nationale existe déjà');
                    }
                } else {
                    console.log('✅ Utilisateur ajouté avec succès!');
                    console.log(`   ID: ${result.insertId}`);
                    console.log(`   Identifiant: ${userData.identifiant}`);
                    console.log(`   Email: ${userData.admin_email}`);
                }
                db.end();
            }
        );
    } catch (err) {
        console.error('❌ Erreur:', err);
        db.end();
    }
}

addUser();
