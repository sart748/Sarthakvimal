-- db.sql
-- Create a simple projects table and seed data for MySQL
CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO projects (name, description) VALUES
('3D Card','CSS 3D transform demo'),
('Canvas Particles','Interactive particle system');
