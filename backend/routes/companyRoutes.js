// routes/companyRoutes.js - Company routes
const express = require('express');
const router = express.Router();
const companyController = require('../controllers/companyController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes require authentication
router.use(authMiddleware);

// Routes
router.get('/', companyController.getCompanies);
router.get('/:id', companyController.getCompany);
router.post('/', companyController.createCompanyValidation, companyController.createCompany);
router.put('/:id', companyController.updateCompanyValidation, companyController.updateCompany);
router.delete('/:id', companyController.deleteCompany);

module.exports = router;
