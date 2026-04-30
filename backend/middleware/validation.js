import { body, validationResult } from 'express-validator';

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// User registration validation
const validateRegister = [
  body('username')
    .isLength({ min: 3, max: 50 })
    .withMessage('Username must be between 3 and 50 characters')
    .isAlphanumeric()
    .withMessage('Username must contain only letters and numbers'),
  
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  
  body('firstName')
    .optional({ checkFalsy: true })
    .isLength({ max: 50 })
    .withMessage('First name must not exceed 50 characters'),
  
  body('lastName')
    .optional({ checkFalsy: true })
    .isLength({ max: 50 })
    .withMessage('Last name must not exceed 50 characters'),
  
  handleValidationErrors
];

// User login validation
const validateLogin = [
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  
  handleValidationErrors
];

// Todo list validation
const validateTodo = [
  body('title')
    .isLength({ min: 1, max: 255 })
    .withMessage('Title must be between 1 and 255 characters'),
  
  body('description')
    .optional({ checkFalsy: true })
    .isLength({ max: 1000 })
    .withMessage('Description must not exceed 1000 characters'),
  
  body('deadlineDate')
    .optional({ checkFalsy: true })
    .isDate()
    .withMessage('Deadline must be a valid date')
    .custom((value) => {
      if (value) {
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
          throw new Error('Deadline cannot be in the past');
        }
      }
      return true;
    }),
  
  handleValidationErrors
];

// Task validation
const validateTask = [
  body('title')
    .isLength({ min: 1, max: 255 })
    .withMessage('Title must be between 1 and 255 characters'),
  
  body('description')
    .optional({ checkFalsy: true })
    .isLength({ max: 1000 })
    .withMessage('Description must not exceed 1000 characters'),
  
  body('deadlineDate')
    .optional({ checkFalsy: true })
    .isDate()
    .withMessage('Deadline must be a valid date')
    .custom((value) => {
      if (value) {
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
          throw new Error('Deadline cannot be in the past');
        }
      }
      return true;
    }),
  
  handleValidationErrors
];

export {
  validateRegister,
  validateLogin,
  validateTodo,
  validateTask,
  handleValidationErrors
};
