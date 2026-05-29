// models/oilFieldModel.js - Oil Field model for CRUD operations
const pool = require('../config/db');

// Create a new oil field
const createOilField = async (name, location, companyId) => {
  const query = `
    INSERT INTO oil_fields (name, location, company_id)
    VALUES ($1, $2, $3)
    RETURNING field_id, name, location, company_id
  `;
  const values = [name, location, companyId];
  const result = await pool.query(query, values);
  return result.rows[0];
};

// Get oil field by ID
const getOilFieldById = async (fieldId) => {
  const query = `
    SELECT of.*, c.name as company_name
    FROM oil_fields of
    JOIN companies c ON of.company_id = c.company_id
    WHERE of.field_id = $1
  `;
  const result = await pool.query(query, [fieldId]);
  return result.rows[0];
};

// Get all oil fields
const getAllOilFields = async () => {
  const query = `
    SELECT of.*, c.name as company_name
    FROM oil_fields of
    JOIN companies c ON of.company_id = c.company_id
  `;
  const result = await pool.query(query);
  return result.rows;
};

// Get oil fields by company
const getOilFieldsByCompany = async (companyId) => {
  const query = `
    SELECT of.*, c.name as company_name
    FROM oil_fields of
    JOIN companies c ON of.company_id = c.company_id
    WHERE of.company_id = $1
  `;
  const result = await pool.query(query, [companyId]);
  return result.rows;
};

// Update oil field
const updateOilField = async (fieldId, name, location, companyId) => {
  const query = `
    UPDATE oil_fields
    SET name = $1, location = $2, company_id = $3
    WHERE field_id = $4
    RETURNING field_id, name, location, company_id
  `;
  const values = [name, location, companyId, fieldId];
  const result = await pool.query(query, values);
  return result.rows[0];
};

// Delete oil field
const deleteOilField = async (fieldId) => {
  const query = 'DELETE FROM oil_fields WHERE field_id = $1 RETURNING field_id';
  const result = await pool.query(query, [fieldId]);
  return result.rows[0];
};

module.exports = {
  createOilField,
  getOilFieldById,
  getAllOilFields,
  getOilFieldsByCompany,
  updateOilField,
  deleteOilField,
};
