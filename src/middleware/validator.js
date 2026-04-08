const { body, query, validationResult } = require('express-validator');

// Check if correct types and non empty values are provided
const addSchoolRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('name is required')
    .isString().withMessage('name must be a string')
    .isLength({ max: 255 }).withMessage('name must be smaller than or equal to 255 characters'),

  body('address')
    .trim()
    .notEmpty().withMessage('address is required')
    .isString().withMessage('address must be a string')
    .isLength({ max: 500 }).withMessage('address must be smaller than or equal to 500 characters'),

  body('latitude')
    .notEmpty().withMessage('latitude is required')
    .isFloat({ min: -90, max: 90 }).withMessage('latitude must be a number between -90 and 90'),

  body('longitude')
    .notEmpty().withMessage('longitude is required')
    .isFloat({ min: -180, max: 180 }).withMessage('longitude must be a number between -180 and 180'),
];

// Check whether user input is within the constraints
const listSchoolsRules = [
  query('latitude')
    .notEmpty().withMessage('latitude is required')
    .isFloat({ min: -90, max: 90 }).withMessage('latitude must be a number between -90 and 90'),

  query('longitude')
    .notEmpty().withMessage('longitude is required')
    .isFloat({ min: -180, max: 180 }).withMessage('longitude must be a number between -180 and 180'),
];

// Validate Request, a General Validation Check
function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
}

module.exports = { addSchoolRules, listSchoolsRules, validate };
