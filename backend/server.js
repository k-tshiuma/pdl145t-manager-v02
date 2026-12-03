const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('./db');
const AuditLog = require('./auditLog');

const app = express();
app.use(cors());
app.use(express.json());
const port = 8082; // Different port from v1

const JWT_SECRET = 'your_secret_key_pdl145_v02'; // Use environment variable in production

// Middleware to extract IP address
const getClientIP = (req) => {
    return req.ip || req.connection.remoteAddress || '';
};

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ erreur: 'Token manquant' });
    }
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.admin = decoded;
        next();
    } catch (err) {
        return res.status(403).json({ erreur: 'Token invalide' });
    }
};

// ===== API ENDPOINTS =====

app.get('/', (req, res) => {
    return res.json({ message: "PDL145 Territoires Manager v02 - Backend" });
});

// ===== AUTHENTIFICATION =====

app.post('/api/authentification/connexion', (req, res) => {
    const { identifiant, mot_de_passe } = req.body;

    if (!identifiant || !mot_de_passe) {
        return res.status(400).json({ erreur: 'Identifiant et mot de passe requis' });
    }

    const sql = "SELECT * FROM administrateurs WHERE identifiant = ? AND actif = 1";

    db.query(sql, [identifiant], async (err, results) => {
        if (err) {
            console.error('Erreur de base de données:', err);
            return res.status(500).json({ erreur: 'Erreur serveur' });
        }

        if (results.length === 0) {
            // Log failed login attempt
            await AuditLog.logAction(0, 'CONNEXION_ECHOUEE', `Tentative avec identifiant: ${identifiant}`, null, null, getClientIP(req)).catch(e => console.log(e));
            return res.status(401).json({ erreur: 'Identifiant ou mot de passe incorrect' });
        }

        const admin = results[0];

        // Compare password with hashed password
        const passwordMatch = await bcrypt.compare(mot_de_passe, admin.mot_de_passe);

        if (!passwordMatch) {
            // Log failed login attempt
            await AuditLog.logAction(admin.id, 'CONNEXION_ECHOUEE', 'Mot de passe incorrect', null, null, getClientIP(req)).catch(e => console.log(e));
            return res.status(401).json({ erreur: 'Identifiant ou mot de passe incorrect' });
        }

        // Create JWT token
        const token = jwt.sign(
            {
                id: admin.id,
                identifiant: admin.identifiant,
                role: admin.role,
                email: admin.admin_email
            },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        // Log successful login
        await AuditLog.logAction(admin.id, 'CONNEXION_REUSSIE', '', null, null, getClientIP(req)).catch(e => console.log(e));

        // Return admin data without password
        const { mot_de_passe: hashPassword, ...adminData } = admin;
        res.json({
            success: true,
            message: 'Connexion réussie',
            token,
            administrateur: adminData
        });
    });
});

// ===== GESTION DES ADMINISTRATEURS =====

// Get all administrators
app.get('/api/administrateurs', verifyToken, (req, res) => {
    const sql = "SELECT id, identite_nationale, prenom, nom, post_nom, admin_email, identifiant, role, adresse, telephone, date_creation, date_modification FROM administrateurs WHERE actif = 1 ORDER BY date_modification DESC";

    db.query(sql, (err, results) => {
        if (err) {
            console.error('Erreur:', err);
            return res.status(500).json({ erreur: 'Erreur serveur' });
        }
        res.json(results);
    });
});

// Get single administrator
app.get('/api/administrateurs/:id', verifyToken, (req, res) => {
    const { id } = req.params;
    const sql = "SELECT id, identite_nationale, prenom, nom, post_nom, admin_email, identifiant, role, adresse, telephone, date_creation, date_modification FROM administrateurs WHERE id = ? AND actif = 1";

    db.query(sql, [id], (err, results) => {
        if (err) {
            console.error('Erreur:', err);
            return res.status(500).json({ erreur: 'Erreur serveur' });
        }
        if (results.length === 0) {
            return res.status(404).json({ erreur: 'Administrateur non trouvé' });
        }
        res.json(results[0]);
    });
});

// Create new administrator
app.post('/api/administrateurs', verifyToken, async (req, res) => {
    const { identite_nationale, prenom, nom, post_nom, admin_email, identifiant, mot_de_passe, role, adresse, telephone } = req.body;

    // Validate required fields
    if (!identite_nationale || !identifiant || !mot_de_passe || !role) {
        return res.status(400).json({ erreur: 'Champs requis: identité nationale, identifiant, mot de passe, rôle' });
    }

    // Validate role
    const rolesValides = ['Super administrateur', 'Moderateur', 'Utilisateur'];
    if (!rolesValides.includes(role)) {
        return res.status(400).json({ erreur: 'Rôle invalide. Valeurs acceptées: Super administrateur, Moderateur, Utilisateur' });
    }

    try {
        // Hash password
        const hashedPassword = await bcrypt.hash(mot_de_passe, 10);

        const sql = `
            INSERT INTO administrateurs 
            (identite_nationale, prenom, nom, post_nom, admin_email, identifiant, mot_de_passe, role, adresse, telephone)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(sql, [identite_nationale, prenom, nom, post_nom, admin_email, identifiant, hashedPassword, role, adresse, telephone], async (err, result) => {
            if (err) {
                console.error('Erreur:', err);
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(400).json({ erreur: 'Cet identifiant, email ou identité nationale existe déjà' });
                }
                return res.status(500).json({ erreur: 'Erreur serveur' });
            }

            // Log the action
            await AuditLog.logAction(
                req.admin.id,
                'CREATION_ADMINISTRATEUR',
                `Création de l'administrateur: ${identifiant}`,
                null,
                { identifiant, role, email: admin_email },
                getClientIP(req)
            ).catch(e => console.log(e));

            res.status(201).json({
                success: true,
                message: 'Administrateur créé avec succès',
                id: result.insertId
            });
        });
    } catch (err) {
        console.error('Erreur:', err);
        res.status(500).json({ erreur: 'Erreur lors du hachage du mot de passe' });
    }
});

// Update administrator
app.put('/api/administrateurs/:id', verifyToken, async (req, res) => {
    const { id } = req.params;
    const { prenom, nom, post_nom, admin_email, role, adresse, telephone, mot_de_passe } = req.body;

    // Get current admin data for audit
    db.query("SELECT * FROM administrateurs WHERE id = ?", [id], async (err, results) => {
        if (err) {
            console.error('Erreur:', err);
            return res.status(500).json({ erreur: 'Erreur serveur' });
        }

        if (results.length === 0) {
            return res.status(404).json({ erreur: 'Administrateur non trouvé' });
        }

        const adminAncien = results[0];
        let updateFields = [];
        let params = [];

        if (prenom !== undefined) {
            updateFields.push('prenom = ?');
            params.push(prenom);
        }
        if (nom !== undefined) {
            updateFields.push('nom = ?');
            params.push(nom);
        }
        if (post_nom !== undefined) {
            updateFields.push('post_nom = ?');
            params.push(post_nom);
        }
        if (admin_email !== undefined) {
            updateFields.push('admin_email = ?');
            params.push(admin_email);
        }
        if (role !== undefined) {
            const rolesValides = ['Super administrateur', 'Moderateur', 'Utilisateur'];
            if (!rolesValides.includes(role)) {
                return res.status(400).json({ erreur: 'Rôle invalide' });
            }
            updateFields.push('role = ?');
            params.push(role);
        }
        if (adresse !== undefined) {
            updateFields.push('adresse = ?');
            params.push(adresse);
        }
        if (telephone !== undefined) {
            updateFields.push('telephone = ?');
            params.push(telephone);
        }

        let hashedPassword = null;
        if (mot_de_passe) {
            try {
                hashedPassword = await bcrypt.hash(mot_de_passe, 10);
                updateFields.push('mot_de_passe = ?');
                params.push(hashedPassword);
            } catch (err) {
                return res.status(500).json({ erreur: 'Erreur lors du hachage du mot de passe' });
            }
        }

        if (updateFields.length === 0) {
            return res.status(400).json({ erreur: 'Aucun champ à mettre à jour' });
        }

        params.push(id);
        const sql = `UPDATE administrateurs SET ${updateFields.join(', ')} WHERE id = ?`;

        db.query(sql, params, async (err) => {
            if (err) {
                console.error('Erreur:', err);
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(400).json({ erreur: 'Cet email ou identifiant existe déjà' });
                }
                return res.status(500).json({ erreur: 'Erreur serveur' });
            }

            // Log the action
            const adminNouveau = { ...adminAncien, ...req.body };
            await AuditLog.logAction(
                req.admin.id,
                'MODIFICATION_ADMINISTRATEUR',
                `Modification de l'administrateur: ${adminAncien.identifiant}`,
                { role: adminAncien.role, email: adminAncien.admin_email },
                { role: adminNouveau.role, email: adminNouveau.admin_email },
                getClientIP(req)
            ).catch(e => console.log(e));

            res.json({
                success: true,
                message: 'Administrateur mis à jour avec succès'
            });
        });
    });
});

// Delete (deactivate) administrator
app.delete('/api/administrateurs/:id', verifyToken, async (req, res) => {
    const { id } = req.params;

    // Get admin info for audit
    db.query("SELECT identifiant, role FROM administrateurs WHERE id = ?", [id], async (err, results) => {
        if (err) {
            console.error('Erreur:', err);
            return res.status(500).json({ erreur: 'Erreur serveur' });
        }

        if (results.length === 0) {
            return res.status(404).json({ erreur: 'Administrateur non trouvé' });
        }

        const admin = results[0];

        // Soft delete - mark as inactive
        db.query("UPDATE administrateurs SET actif = 0 WHERE id = ?", [id], async (err) => {
            if (err) {
                console.error('Erreur:', err);
                return res.status(500).json({ erreur: 'Erreur serveur' });
            }

            // Log the action
            await AuditLog.logAction(
                req.admin.id,
                'SUPPRESSION_ADMINISTRATEUR',
                `Suppression de l'administrateur: ${admin.identifiant}`,
                { identifiant: admin.identifiant, role: admin.role },
                null,
                getClientIP(req)
            ).catch(e => console.log(e));

            res.json({
                success: true,
                message: 'Administrateur supprimé avec succès'
            });
        });
    });
});

// ===== JOURNAL D'AUDIT =====

// Get audit logs for current user
app.get('/api/journal-audit/mon-activite', verifyToken, async (req, res) => {
    try {
        const logs = await AuditLog.getLogsForAdmin(req.admin.id, 100);
        res.json(logs);
    } catch (err) {
        console.error('Erreur:', err);
        res.status(500).json({ erreur: 'Erreur serveur' });
    }
});

// Get all audit logs (admin only)
app.get('/api/journal-audit', verifyToken, async (req, res) => {
    if (req.admin.role !== 'Super administrateur') {
        return res.status(403).json({ erreur: 'Accès non autorisé' });
    }

    try {
        const logs = await AuditLog.getAllLogs(null, 200);
        res.json(logs);
    } catch (err) {
        console.error('Erreur:', err);
        res.status(500).json({ erreur: 'Erreur serveur' });
    }
});

// Start server
app.listen(port, () => {
    console.log(`Serveur écoute sur le port ${port}`);
});
