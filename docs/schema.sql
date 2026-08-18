CREATE DATABASE IF NOT EXISTS position_cadron
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE position_cadron;

-- Conservée pour une réactivation future de l'authentification.
-- Non utilisée tant que l'accès reste libre (sans login).
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Simplifiée : juste un matricule (référence), plus de nom ni description
CREATE TABLE machines (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reference VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    matricule VARCHAR(20) NOT NULL UNIQUE,
    machine_id INT NOT NULL,
    dimension_cuivre VARCHAR(50),
    dimension_isolation VARCHAR(50),
    photo_path VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_tools_machine FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE RESTRICT ON UPDATE CASCADE
);

-- Simplifiée : plus de "type", juste description + priorité. reporter_name optionnel, pas de compte.
CREATE TABLE alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tool_id INT NOT NULL,
    reporter_name VARCHAR(100),
    description TEXT NOT NULL,
    priority ENUM('faible', 'moyenne', 'urgente') NOT NULL DEFAULT 'moyenne',
    status ENUM('nouvelle', 'en_cours', 'resolue') NOT NULL DEFAULT 'nouvelle',
    admin_comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP NULL,
    CONSTRAINT fk_alerts_tool FOREIGN KEY (tool_id) REFERENCES tools(id) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX idx_alerts_status ON alerts(status);
CREATE INDEX idx_alerts_priority ON alerts(priority);
