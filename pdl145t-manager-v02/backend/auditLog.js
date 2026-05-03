// Audit logging module for tracking admin actions
const db = require('./db'); // Import db from separate module

const AuditLog = {
  // Log an action in the audit table
  logAction: async (idAdministrateur, action, description = '', ancienValeur = null, nouveauValeur = null, adresseIP = '') => {
    return new Promise((resolve, reject) => {
      const sql = `
        INSERT INTO journal_audit 
        (id_administrateur, action, description, ancien_valeur, nouveau_valeur, adresse_ip)
        VALUES (?, ?, ?, ?, ?, ?)
      `;

      const params = [
        idAdministrateur,
        action,
        description,
        ancienValeur ? JSON.stringify(ancienValeur) : null,
        nouveauValeur ? JSON.stringify(nouveauValeur) : null,
        adresseIP
      ];

      db.query(sql, params, (err, result) => {
        if (err) {
          console.error('Erreur lors de l\'enregistrement du journal d\'audit:', err);
          reject(err);
        } else {
          resolve(result);
        }
      });
    });
  },

  // Get audit logs for an administrator
  getLogsForAdmin: async (idAdministrateur, limit = 50) => {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT * FROM journal_audit 
        WHERE id_administrateur = ? 
        ORDER BY date_action DESC 
        LIMIT ?
      `;

      db.query(sql, [idAdministrateur, limit], (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  },

  // Get all audit logs with optional filters
  getAllLogs: async (action = null, limit = 100) => {
    return new Promise((resolve, reject) => {
      let sql = 'SELECT * FROM journal_audit WHERE 1=1';
      const params = [];

      if (action) {
        sql += ' AND action = ?';
        params.push(action);
      }

      sql += ' ORDER BY date_action DESC LIMIT ?';
      params.push(limit);

      db.query(sql, params, (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  },

  // Get audit logs between dates
  getLogsByDateRange: async (startDate, endDate, limit = 100) => {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT * FROM journal_audit 
        WHERE date_action BETWEEN ? AND ? 
        ORDER BY date_action DESC 
        LIMIT ?
      `;

      db.query(sql, [startDate, endDate, limit], (err, results) => {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }
};

module.exports = AuditLog;
