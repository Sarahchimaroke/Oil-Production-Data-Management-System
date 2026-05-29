-- Database schema for Oil Production Data Management System (OPDMS)
-- Run this script in your PostgreSQL database

-- Create database (if not exists)
-- CREATE DATABASE opdms_db;

-- Use the database
-- \c opdms_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  user_id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(50) NOT NULL CHECK (role IN ('Admin', 'Company', 'Auditor')),
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create companies table
CREATE TABLE IF NOT EXISTS companies (
  company_id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  license_no VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create oil_fields table
CREATE TABLE IF NOT EXISTS oil_fields (
  field_id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  company_id INTEGER REFERENCES companies(company_id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create production_data table
CREATE TABLE IF NOT EXISTS production_data (
  id SERIAL PRIMARY KEY,
  field_id INTEGER REFERENCES oil_fields(field_id) ON DELETE CASCADE,
  date DATE NOT NULL,
  barrels_produced DECIMAL(10,2) NOT NULL CHECK (barrels_produced >= 0),
  revenue DECIMAL(10,2) NOT NULL CHECK (revenue >= 0),
  remarks TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id SERIAL PRIMARY KEY,
  message TEXT NOT NULL,
  type VARCHAR(50) NOT NULL CHECK (type IN ('info', 'warning', 'alert')),
  user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_production_data_field_id ON production_data(field_id);
CREATE INDEX IF NOT EXISTS idx_production_data_date ON production_data(date);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_oil_fields_company_id ON oil_fields(company_id);

-- Insert sample data (optional - for testing)
-- Sample admin user (password: admin123)
INSERT INTO users (name, email, role, password) VALUES
('Admin User', 'admin@opdms.com', 'Admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi')
ON CONFLICT (email) DO NOTHING;

-- Sample companies
INSERT INTO companies (name, license_no) VALUES
('PetroTech Solutions', 'LIC001'),
('EnergyCorp Ltd', 'LIC002'),
('OilFlow Industries', 'LIC003')
ON CONFLICT (license_no) DO NOTHING;

-- Sample oil fields
INSERT INTO oil_fields (name, location, company_id) VALUES
('North Field Alpha', 'Northern Region', 1),
('South Basin Beta', 'Southern Region', 1),
('East Ridge Gamma', 'Eastern Region', 2),
('West Valley Delta', 'Western Region', 3)
ON CONFLICT DO NOTHING;

-- Sample production data
INSERT INTO production_data (field_id, date, barrels_produced, revenue, remarks) VALUES
(1, '2024-01-01', 1500.50, 75000.00, 'Normal production'),
(1, '2024-01-02', 1450.25, 72500.00, 'Slight decrease due to maintenance'),
(2, '2024-01-01', 1200.75, 60000.00, 'Stable production'),
(2, '2024-01-02', 1180.00, 59000.00, 'Minor equipment check'),
(3, '2024-01-01', 1800.00, 90000.00, 'High yield day'),
(4, '2024-01-01', 950.50, 47500.00, 'New field startup')
ON CONFLICT DO NOTHING;

-- Sample notifications
INSERT INTO notifications (message, type, user_id) VALUES
('Welcome to OPDMS! System is ready for use.', 'info', 1),
('Production data for North Field Alpha updated successfully.', 'info', 1),
('Maintenance scheduled for South Basin Beta next week.', 'warning', 1)
ON CONFLICT DO NOTHING;
