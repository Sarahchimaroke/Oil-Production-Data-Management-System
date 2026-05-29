// controllers/oilFieldController.js - Oil Field controller
const { body, validationResult } = require('express-validator');
const oilFieldModel = require('../models/oilFieldModel');

// Get all oil fields
const getOilFields = async (req, res) => {
  try {
    const oilFields = await oilFieldModel.getAllOilFields();
    res.json(oilFields);
  } catch (error) {
    console.error('Error getting oil fields:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get oil field by ID
const getOilField = async (req, res) => {
  try {
    const { id } = req.params;
    const oilField = await oilFieldModel.getOilFieldById(id);
    if (!oilField) {
      return res.status(404).json({ message: 'Oil field not found' });
    }
    res.json(oilField);
  } catch (error) {
    console.error('Error getting oil field:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get oil fields by company
const getOilFieldsByCompany = async (req, res) => {
  try {
    const { companyId } = req.params;
    const oilFields = await oilFieldModel.getOilFieldsByCompany(companyId);
    res.json(oilFields);
  } catch (error) {
    console.error('Error getting oil fields by company:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create a new oil field
const createOilField = async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, location, companyId } = req.body;
    const newOilField = await oilFieldModel.createOilField(name, location, companyId);
    res.status(201).json(newOilField);
  } catch (error) {
    console.error('Error creating oil field:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update oil field
const updateOilField = async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { name, location, companyId } = req.body;
    const updatedOilField = await oilFieldModel.updateOilField(id, name, location, companyId);
    if (!updatedOilField) {
      return res.status(404).json({ message: 'Oil field not found' });
    }
    res.json(updatedOilField);
  } catch (error) {
    console.error('Error updating oil field:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete oil field
const deleteOilField = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedOilField = await oilFieldModel.deleteOilField(id);
    if (!deletedOilField) {
      return res.status(404).json({ message: 'Oil field not found' });
    }
    res.json({ message: 'Oil field deleted successfully' });
  } catch (error) {
    console.error('Error deleting oil field:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Validation rules
const createOilFieldValidation = [
  body('name').notEmpty().withMessage('Oil field name is required'),
  body('location').notEmpty().withMessage('Location is required'),
  body('companyId').isInt().withMessage('Valid company ID is required'),
];

const updateOilFieldValidation = [
  body('name').notEmpty().withMessage('Oil field name is required'),
  body('location').notEmpty().withMessage('Location is required'),
  body('companyId').isInt().withMessage('Valid company ID is required'),
];

module.exports = {
  getOilFields,
  getOilField,
  getOilFieldsByCompany,
  createOilField,
  updateOilField,
  deleteOilField,
  createOilFieldValidation,
  updateOilFieldValidation,
};
