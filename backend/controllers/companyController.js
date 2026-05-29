// controllers/companyController.js - Company controller
const { body, validationResult } = require('express-validator');
const companyModel = require('../models/companyModel');

// Get all companies
const getCompanies = async (req, res) => {
  try {
    const companies = await companyModel.getAllCompanies();
    res.json(companies);
  } catch (error) {
    console.error('Error getting companies:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get company by ID
const getCompany = async (req, res) => {
  try {
    const { id } = req.params;
    const company = await companyModel.getCompanyById(id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }
    res.json(company);
  } catch (error) {
    console.error('Error getting company:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create a new company
const createCompany = async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, licenseNo } = req.body;
    const newCompany = await companyModel.createCompany(name, licenseNo);
    res.status(201).json(newCompany);
  } catch (error) {
    console.error('Error creating company:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update company
const updateCompany = async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { name, licenseNo } = req.body;
    const updatedCompany = await companyModel.updateCompany(id, name, licenseNo);
    if (!updatedCompany) {
      return res.status(404).json({ message: 'Company not found' });
    }
    res.json(updatedCompany);
  } catch (error) {
    console.error('Error updating company:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete company
const deleteCompany = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCompany = await companyModel.deleteCompany(id);
    if (!deletedCompany) {
      return res.status(404).json({ message: 'Company not found' });
    }
    res.json({ message: 'Company deleted successfully' });
  } catch (error) {
    console.error('Error deleting company:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Validation rules
const createCompanyValidation = [
  body('name').notEmpty().withMessage('Company name is required'),
  body('licenseNo').notEmpty().withMessage('License number is required'),
];

const updateCompanyValidation = [
  body('name').notEmpty().withMessage('Company name is required'),
  body('licenseNo').notEmpty().withMessage('License number is required'),
];

module.exports = {
  getCompanies,
  getCompany,
  createCompany,
  updateCompany,
  deleteCompany,
  createCompanyValidation,
  updateCompanyValidation,
};
