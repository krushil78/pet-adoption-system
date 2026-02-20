const express = require('express');
const router = express.Router();

const petController = require('../controllers/pet.controller');
const verifyToken = require('../middleware/auth.middleware');
const allowRoles = require('../middleware/role.middleware');
const upload = require('../middleware/upload.middleware');

// Public routes (Visitor)
router.get('/', petController.getAllPets);
router.get('/:id', petController.getPetById);

// Admin routes
router.post('/',  verifyToken, allowRoles('admin'), upload.single('image'),  petController.createPet);
router.put('/:id', verifyToken, allowRoles('admin'), petController.updatePet);
router.delete('/:id', verifyToken, allowRoles('admin'), petController.deletePet);

module.exports = router;