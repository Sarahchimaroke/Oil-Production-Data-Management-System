// routes/oilFieldRoutes.js - Oil Field routes
const express = require('express');
const router = express.Router();
const oilFieldController = require('../controllers/oilFieldController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes require authentication
router.use(authMiddleware);

// Routes
router.get('/', oilFieldController.getOilFields);
router.get('/company/:companyId', oilFieldController.getOilFieldsByCompany);
router.get('/:id', oilFieldController.getOilField);
router.post('/', oilFieldController.createOilFieldValidation, oilFieldController.createOilField);
router.put('/:id', oilFieldController.updateOilFieldValidation, oilFieldController.updateOilField);
router.delete('/:id', oilFieldController.deleteOilField);

module.exports = router;
