-- Create PDL145 Territoires Database
CREATE DATABASE IF NOT EXISTS pdl145territoires CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pdl145territoires;

-- Create Administrateurs Table
CREATE TABLE IF NOT EXISTS `administrateurs` (
  `id` int(11) NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `identite_nationale` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL UNIQUE,
  `prenom` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `nom` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `post_nom` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `admin_email` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL UNIQUE,
  `identifiant` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL UNIQUE,
  `mot_de_passe` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `adresse` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `telephone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `date_creation` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `date_modification` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `actif` BOOLEAN DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Audit Log Table
CREATE TABLE IF NOT EXISTS `journal_audit` (
  `id` int(11) NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `id_administrateur` int(11) NOT NULL,
  `action` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` TEXT COLLATE utf8mb4_unicode_ci,
  `ancien_valeur` JSON DEFAULT NULL,
  `nouveau_valeur` JSON DEFAULT NULL,
  `adresse_ip` varchar(45) COLLATE utf8mb4_unicode_ci,
  `date_action` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_administrateur) REFERENCES administrateurs(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create index for journal_audit queries
CREATE INDEX idx_administrateur_date ON journal_audit(id_administrateur, date_action DESC);
CREATE INDEX idx_action ON journal_audit(action);

-- Insert sample data (passwords should be hashed with bcrypt in production)
INSERT INTO administrateurs (identite_nationale, prenom, nom, admin_email, identifiant, mot_de_passe, role, telephone, adresse)
VALUES 
('12345678901234', 'Jean', 'Dupont', 'jean.dupont@example.com', 'admin1', '$2b$10$2lLrJe7ZVhpKJSVlZMM/BO8iDKWd2xHEPKxJNl8S4RZlCEzVLsOJS', 'Super administrateur', '+243123456789', 'Kinshasa');

-- Display created tables
SHOW TABLES;
