// models/companyModel.js - Company model for CRUD operations
const pool = require('../config/db');

// Create a new company
const createCompany = async (name, licenseNo) => {
  const query = `
    INSERT INTO companies (name, license_no)
    VALUES ($1, $2)
    RETURNING company_id, name, license_no
  `;
  const values = [name, licenseNo];
  const result = await pool.query(query, values);
  return result.rows[0];
};

// Get company by ID
const getCompanyById = async (companyId) => {
  const query = 'SELECT * FROM companies WHERE company_id = $1';
  const result = await pool.query(query, [companyId]);
  return result.rows[0];
};

// Get all companies
const getAllCompanies = async () => {
  const query = 'SELECT * FROM companies';
  const result = await pool.query(query);
  return result.rows;
};

// Update company
const updateCompany = async (companyId, name, licenseNo) => {
  const query = `
    UPDATE companies
    SET name = $1, license_no = $2
    WHERE company_id = $3
    RETURNING company_id, name, license_no
  `;
  const values = [name, licenseNo, companyId];
  const result = await pool.query(query, values);
  return result.rows[0];
};

// Delete company
const deleteCompany = async (companyId) => {
  const query = 'DELETE FROM companies WHERE company_id = $1 RETURNING company_id';
  const result = await pool.query(query, [companyId]);
  return result.rows[0];
};

module.exports = {
  createCompany,
  getCompanyById,
  getAllCompanies,
  updateCompany,
  deleteCompany,
};
