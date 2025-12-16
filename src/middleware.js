const validator = require("validator");
const cookieParser = require("cookie-parser");

/**
 * Middleware to validate signup request data
 * Validates: firstName, lastName, email, password
 */
const validateSignUp = (req, res, next) => {
  const { firstName, lastName, email, password } = req.body;

  // Check if required fields are present
  if (!firstName || !lastName || !email || !password) {
    return res.status(400).send({
      message: "Missing required fields: firstName, lastName, email, password",
    });
  }

  // Validate firstName
  if (firstName.length < 3 || firstName.length > 40) {
    return res.status(400).send({
      message: "firstName must be between 3 and 40 characters",
    });
  }

  // Validate lastName
  if (!lastName || lastName.trim().length === 0) {
    return res.status(400).send({
      message: "lastName is required and cannot be empty",
    });
  }

  // Validate email format
  if (!validator.isEmail(email)) {
    return res.status(400).send({
      message: "Invalid email format",
    });
  }

  // Validate password strength
  if (!validator.isStrongPassword(password)) {
    return res.status(400).send({
      message:
        "Password must be strong (min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 symbol)",
    });
  }

  next();
};

/**
 * Middleware to validate login request data
 * Validates: email, password
 */
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  // Check if required fields are present
  if (!email || !password) {
    return res.status(400).send({
      message: "Missing required fields: email, password",
    });
  }

  // Validate email format
  if (!validator.isEmail(email)) {
    return res.status(400).send({
      message: "Invalid email format",
    });
  }

  // Validate password is not empty
  if (password.length === 0) {
    return res.status(400).send({
      message: "Password cannot be empty",
    });
  }

  next();
};

/**
 * Middleware to authenticate user by checking token cookie
 * Validates that a valid token cookie exists
 */
const authenticateUser = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).send({
        message: "Unauthorized: No token provided",
      });
    }

    // TODO: Replace with JWT verification when JWT is implemented
    // For now, just check if token exists
    // In production, verify JWT: jwt.verify(token, process.env.JWT_SECRET)

    next();
  } catch (error) {
    res.status(401).send({
      message: "Unauthorized: Invalid token",
    });
  }
};

module.exports = {
  validateSignUp,
  validateLogin,
  authenticateUser,
};
