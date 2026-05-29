// models/productionModel.js - Production Data model for CRUD operations
const pool = require('../config/db');

// Create new production data
const createProductionData = async (fieldId, date, barrelsProduced, revenue, remarks) => {
  const query = `
    INSERT INTO production_data (field_id, date, barrels_produced, revenue, remarks)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, field_id, date, barrels_produced, revenue, remarks
  `;
  const values = [fieldId, date, barrelsProduced, revenue, remarks];
  const result = await pool.query(query, values);
  return result.rows[0];
};

// Get production data by ID
const getProductionDataById = async (id) => {
  const query = `
    SELECT pd.*, of.name as field_name, c.name as company_name
    FROM production_data pd
    JOIN oil_fields of ON pd.field_id = of.field_id
    JOIN companies c ON of.company_id = c.company_id
    WHERE pd.id = $1
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

// Get all production data
const getAllProductionData = async () => {
  const query = `
    SELECT pd.*, of.name as field_name, c.name as company_name
    FROM production_data pd
    JOIN oil_fields of ON pd.field_id = of.field_id
    JOIN companies c ON of.company_id = c.company_id
    ORDER BY pd.date DESC
  `;
  const result = await pool.query(query);
  return result.rows;
};

// Get production data by field
const getProductionDataByField = async (fieldId) => {
  const query = `
    SELECT pd.*, of.name as field_name, c.name as company_name
    FROM production_data pd
    JOIN oil_fields of ON pd.field_id = of.field_id
    JOIN companies c ON of.company_id = c.company_id
    WHERE pd.field_id = $1
    ORDER BY pd.date DESC
  `;
  const result = await pool.query(query, [fieldId]);
  return result.rows;
};

// Get production data by date range
const getProductionDataByDateRange = async (startDate, endDate) => {
  const query = `
    SELECT pd.*, of.name as field_name, c.name as company_name
    FROM production_data pd
    JOIN oil_fields of ON pd.field_id = of.field_id
    JOIN companies c ON of.company_id = c.company_id
    WHERE pd.date BETWEEN $1 AND $2
    ORDER BY pd.date DESC
  `;
  const result = await pool.query(query, [startDate, endDate]);
  return result.rows;
};

// Update production data
const updateProductionData = async (id, fieldId, date, barrelsProduced, revenue, remarks) => {
  const query = `
    UPDATE production_data
    SET field_id = $1, date = $2, barrels_produced = $3, revenue = $4, remarks = $5
    WHERE id = $6
    RETURNING id, field_id, date, barrels_produced, revenue, remarks
  `;
  const values = [fieldId, date, barrelsProduced, revenue, remarks, id];
  const result = await pool.query(query, values);
  return result.rows[0];
};

// Delete production data
const deleteProductionData = async (id) => {
  const query = 'DELETE FROM production_data WHERE id = $1 RETURNING id';
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

// Get production summary (total barrels and revenue by field)
const getProductionSummary = async () => {
  const query = `
    SELECT of.field_id, of.name as field_name, c.name as company_name,
           SUM(pd.barrels_produced) as total_barrels,
           SUM(pd.revenue) as total_revenue
    FROM production_data pd
    JOIN oil_fields of ON pd.field_id = of.field_id
    JOIN companies c ON of.company_id = c.company_id
    GROUP BY of.field_id, of.name, c.name
    ORDER BY total_barrels DESC
  `;
  const result = await pool.query(query);
  return result.rows;
};

module.exports = {
  createProductionData,
  getProductionDataById,
  getAllProductionData,
  getProductionDataByField,
  getProductionDataByDateRange,
  updateProductionData,
  deleteProductionData,
  getProductionSummary,
};
