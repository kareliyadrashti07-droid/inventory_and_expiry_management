
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  // Check email
  if (!email || !email.trim()) {
    return res.status(400).json({
      success: false,
      message: "Email is required."
    });
  }

  // Check email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid email address."
    });
  }

  // Check password
  if (!password || typeof password !== "string") {
    return res.status(400).json({
      success: false,
      message: "Password is required."
    });
  }

  next();
};

// Registration validation
const validateRegister = (req, res, next) => {
  const { name, email, phone, password, role } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({
      success: false,
      message: "Name is required."
    });
  }

  if (!email || !email.trim()) {
    return res.status(400).json({
      success: false,
      message: "Email is required."
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: "Invalid email address."
    });
  }

  if (!phone || !/^\d{10}$/.test(phone)) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid 10-digit phone number."
    });
  }

  if (!password || password.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Password must contain at least 6 characters."
    });
  }

  if (role && !["admin", "staff"].includes(role)) {
    return res.status(400).json({
      success: false,
      message: "Invalid user role."
    });
  }

  next();
};

module.exports = {
  validateLogin,
  validateRegister
};
