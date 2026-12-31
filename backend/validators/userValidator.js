
const validateUser = (req, res, next) => {
  const {
    name,
    email,
    phone,
    password,
    role,
    status
  } = req.body;

  // Name validation
  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({
      success: false,
      message: "User name is required."
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid email address."
    });
  }

  // Phone validation
  if (!phone || !/^\d{10}$/.test(String(phone))) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid 10-digit phone number."
    });
  }

  // Password validation
  if (password !== undefined && password.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Password must contain at least 6 characters."
    });
  }

  // Role validation
  if (role && !["admin", "staff"].includes(role)) {
    return res.status(400).json({
      success: false,
      message: "Role must be admin or staff."
    });
  }

  // Status validation
  if (status && !["active", "inactive"].includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Status must be active or inactive."
    });
  }

  next();
};

module.exports = { validateUser };
