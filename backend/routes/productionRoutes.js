// routes/productionRoutes.js - Production Data routes
const express = require('express');
const router = express.Router();
const productionController = require('../controllers/productionController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes require authentication
router.use(authMiddleware);

// Routes
router.get('/', productionController.getProductionData);
router.get('/summary', productionController.getProductionSummary);
router.get('/field/:fieldId', productionController.getProductionDataByField);
router.get('/date-range', productionController.getProductionDataByDateRange);
router.get('/:id', productionController.getProductionDataById);
router.post('/', productionController.createProductionDataValidation, productionController.createProductionData);
router.put('/:id', productionController.updateProductionDataValidation, productionController.updateProductionData);
router.delete('/:id', productionController.deleteProductionData);

module.exports = router;
