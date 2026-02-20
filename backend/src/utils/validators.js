const { body, param } = require('express-validator');

// Auth Validators
exports.registerValidator = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('email required'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters')
];

exports.loginValidator = [
  body('email').isEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password required')
];

// Pet Validators
exports.createPetValidator = [
  body('name').notEmpty(),
  body('species').notEmpty(),
  body('breed').notEmpty(),
  body('age').isNumeric().withMessage('Age must be number')
];

// Adoption Status Validator
exports.updateAdoptionValidator = [
  body('status')
    .isIn(['approved', 'rejected'])
    .withMessage('Invalid status')
];