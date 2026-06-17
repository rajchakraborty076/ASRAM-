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

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
exports.getUsers = async (req, res, next) => {
  try {
    const { role, department, status, search } = req.query;
    const query = {};

    if (role) query.role = role;
    if (department) query.department = department;
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { rollNumber: { $regex: search, $options: 'i' } },
      ];
    }

    const users = await User.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single user
// @route   GET /api/users/:id
// @access  Private/Admin
exports.getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: `User not found with id of ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private/Admin
exports.updateUser = async (req, res, next) => {
  try {
    let user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: `User not found with id of ${req.params.id}`,
      });
    }

    // Update fields
    const fieldsToUpdate = {
      name: req.body.name,
      email: req.body.email,
      role: req.body.role,
      rollNumber: req.body.rollNumber,
      department: req.body.department,
      phone: req.body.phone,
      status: req.body.status,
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

    // If password is being updated
    if (req.body.password) {
      user.password = req.body.password;
      // We will save user so that the pre('save') password hashing hook triggers
      Object.assign(user, fieldsToUpdate);
      await user.save();
    } else {
      user = await User.findByIdAndUpdate(req.params.id, fieldsToUpdate, {
        new: true,
        runValidators: true,
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: `User not found with id of ${req.params.id}`,
      });
    }

    // Do not allow deleting self
    if (user._id.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'You cannot delete your own admin account',
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new user (Admin portal)
// @route   POST /api/users
// @access  Private/Admin
exports.createUser = async (req, res, next) => {
  try {
    const { name, email, password, role, rollNumber, department, phone, profilePicture } = req.body;

    // Validate email ends with @asram.edu
    if (!email || !email.endsWith('@asram.edu')) {
      return res.status(400).json({
        success: false,
        message: 'User email must end with @asram.edu',
      });
    }

    // Validate profile picture size
    if (profilePicture && !validateProfilePicture(profilePicture)) {
      return res.status(400).json({
        success: false,
        message: 'Profile picture must be under 250KB',
      });
    }

    // Check if email already registered
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'Email is already registered',
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'student',
      rollNumber: rollNumber || '',
      department: department || '',
      phone: phone || '',
      profilePicture: profilePicture || '',
      status: 'active',
    });

    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user login audit logs
// @route   GET /api/users/audit-logs
// @access  Private/Admin
exports.getAuditLogs = async (req, res, next) => {
  try {
    const logs = await AuditLog.find()
      .populate('user', 'name role')
      .sort({ loginTime: -1 });

    res.status(200).json({
      success: true,
      count: logs.length,
      data: logs,
    });
  } catch (error) {
    next(error);
  }
};
