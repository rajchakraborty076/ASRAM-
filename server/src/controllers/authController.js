const User = require('../models/User');
const AuditLog = require('../models/AuditLog');

const validateProfilePicture = (profilePicture) => {
  if (profilePicture && profilePicture.startsWith('data:image/')) {
    const parts = profilePicture.split(',');
    if (parts[1]) {
      const buffer = Buffer.from(parts[1], 'base64');
      return buffer.length <= 250 * 1024; // 250KB
    }
  }
  return true;
};

// @desc    Register a user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role, rollNumber, department, phone, profilePicture } = req.body;

    // Validate email suffix
    if (!email || !email.endsWith('@asram.edu')) {
      return res.status(400).json({
        success: false,
        message: 'Registration is restricted to @asram.edu email addresses only',
      });
    }

    // Validate profile picture size
    if (profilePicture && !validateProfilePicture(profilePicture)) {
      return res.status(400).json({
        success: false,
        message: 'Profile picture must be under 250KB',
      });
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'Email is already registered',
      });
    }

    // Determine status: default active
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'student', // default role is student
      rollNumber: rollNumber || '',
      department: department || '',
      phone: phone || '',
      profilePicture: profilePicture || '',
      status: 'active',
    });

    sendTokenResponse(user, 201, res);
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const ipAddress = req.ip || req.headers['x-forwarded-for'] || '127.0.0.1';

    // Validate email & password
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
    }

    // Check for user (include password)
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      await AuditLog.create({ email, status: 'failed', ipAddress });
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    // Check if status is inactive
    if (user.status === 'inactive') {
      await AuditLog.create({ user: user._id, email, status: 'failed', ipAddress });
      return res.status(403).json({
        success: false,
        message: 'Your account is inactive. Please contact admin.',
      });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      await AuditLog.create({ user: user._id, email, status: 'failed', ipAddress });
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    // Log successful login
    await AuditLog.create({ user: user._id, email, status: 'success', ipAddress });

    sendTokenResponse(user, 200, res);
  } catch (error) {
    next(error);
  }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile details
// @route   PUT /api/auth/updatedetails
// @access  Private
exports.updateDetails = async (req, res, next) => {
  try {
    const fieldsToUpdate = {
      name: req.body.name,
      phone: req.body.phone,
      profilePicture: req.body.profilePicture,
    };

    // Validate profile picture size
    if (fieldsToUpdate.profilePicture && !validateProfilePicture(fieldsToUpdate.profilePicture)) {
      return res.status(400).json({
        success: false,
        message: 'Profile picture must be under 250KB',
      });
    }

    // Remove undefined fields
    Object.keys(fieldsToUpdate).forEach(
      (key) => fieldsToUpdate[key] === undefined && delete fieldsToUpdate[key]
    );

    const user = await User.findByIdAndUpdate(req.user.id, fieldsToUpdate, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        rollNumber: user.rollNumber,
        department: user.department,
        phone: user.phone,
        profilePicture: user.profilePicture || '',
        status: user.status,
      },
    });
  } catch (error) {
    next(error);
  }
};


// Helper function to get token from model, create cookie and send response
const sendTokenResponse = (user, statusCode, res) => {
  // Create token
  const token = user.getSignedJwtToken();

  res.status(statusCode).json({
    success: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      rollNumber: user.rollNumber,
      department: user.department,
      phone: user.phone,
      profilePicture: user.profilePicture || '',
      status: user.status,
    },
  });
};
