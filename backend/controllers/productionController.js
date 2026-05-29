// controllers/productionController.js - Production Data controller
const { body, validationResult } = require('express-validator');
const productionModel = require('../models/productionModel');

// Get all production data
const getProductionData = async (req, res) => {
  try {
    const productionData = await productionModel.getAllProductionData();
    res.json(productionData);
  } catch (error) {
    console.error('Error getting production data:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get production data by ID
const getProductionDataById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await productionModel.getProductionDataById(id);
    if (!data) {
      return res.status(404).json({ message: 'Production data not found' });
    }
    res.json(data);
  } catch (error) {
    console.error('Error getting production data by ID:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get production data by field
const getProductionDataByField = async (req, res) => {
  try {
    const { fieldId } = req.params;
    const data = await productionModel.getProductionDataByField(fieldId);
    res.json(data);
  } catch (error) {
    console.error('Error getting production data by field:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get production data by date range
const getProductionDataByDateRange = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    if (!startDate || !endDate) {
      return res.status(400).json({ message: 'Start date and end date are required' });
    }
    const data = await productionModel.getProductionDataByDateRange(startDate, endDate);
    res.json(data);
  } catch (error) {
    console.error('Error getting production data by date range:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get production summary
const getProductionSummary = async (req, res) => {
  try {
    const summary = await productionModel.getProductionSummary();
    res.json(summary);
  } catch (error) {
    console.error('Error getting production summary:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create new production data
const createProductionData = async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { fieldId, date, barrelsProduced, revenue, remarks } = req.body;
    const newData = await productionModel.createProductionData(fieldId, date, barrelsProduced, revenue, remarks);
    res.status(201).json(newData);
  } catch (error) {
    console.error('Error creating production data:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update production data
const updateProductionData = async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { fieldId, date, barrelsProduced, revenue, remarks } = req.body;
    const updatedData = await productionModel.updateProductionData(id, fieldId, date, barrelsProduced, revenue, remarks);
    if (!updatedData) {
      return res.status(404).json({ message: 'Production data not found' });
    }
    res.json(updatedData);
  } catch (error) {
    console.error('Error updating production data:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete production data
const deleteProductionData = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedData = await productionModel.deleteProductionData(id);
    if (!deletedData) {
      return res.status(404).json({ message: 'Production data not found' });
    }
    res.json({ message: 'Production data deleted successfully' });
  } catch (error) {
    console.error('Error deleting production data:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Validation rules
const createProductionDataValidation = [
  body('fieldId').isInt().withMessage('Valid field ID is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('barrelsProduced').isFloat({ min: 0 }).withMessage('Barrels produced must be a positive number'),
  body('revenue').isFloat({ min: 0 }).withMessage('Revenue must be a positive number'),
  body('remarks').optional().isString(),
];

const updateProductionDataValidation = [
  body('fieldId').isInt().withMessage('Valid field ID is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('barrelsProduced').isFloat({ min: 0 }).withMessage('Barrels produced must be a positive number'),
  body('revenue').isFloat({ min: 0 }).withMessage('Revenue must be a positive number'),
  body('remarks').optional().isString(),
];

module.exports = {
  getProductionData,
  getProductionDataById,
  getProductionDataByField,
  getProductionDataByDateRange,
  getProductionSummary,
  createProductionData,
  updateProductionData,
  deleteProductionData,
  createProductionDataValidation,
  updateProductionDataValidation,
};
