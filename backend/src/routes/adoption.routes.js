const express = require('express');
const router = express.Router();

const adoptionController = require('../controllers/adoption.controller');
const verifyToken = require('../middleware/auth.middleware');
const allowRoles = require('../middleware/role.middleware');
const validate = require('../middleware/validation.middleware');
const { updateAdoptionValidator } = require('../utils/validators');

// User routes
router.post('/:petId', verifyToken, allowRoles('user'), adoptionController.apply);
router.get('/me', verifyToken, allowRoles('user'), adoptionController.getMyApplications);

// Admin routes
router.get('/', verifyToken, allowRoles('admin'), adoptionController.getAll);
router.put('/:id', verifyToken, allowRoles('admin'), updateAdoptionValidator, validate, adoptionController.updateStatus);

module.exports = router;