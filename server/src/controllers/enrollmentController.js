const Enrollment = require('../models/Enrollment');
const Club = require('../models/Club');

// @desc    Submit club enrollment request
// @route   POST /api/enrollments
// @access  Private/Student
exports.createEnrollment = async (req, res, next) => {
  try {
    const { club, reason } = req.body;

    if (!club || !reason) {
      return res.status(400).json({
        success: false,
        message: 'Please specify the club and a reason for enrollment',
      });
    }

    // Verify club exists and is active
    const targetClub = await Club.findById(club);
    if (!targetClub || !targetClub.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Active club not found',
      });
    }

    // Check for existing pending or approved enrollments
    const existingEnrollment = await Enrollment.findOne({
      student: req.user.id,
      club,
      status: { $in: ['pending', 'approved'] },
    });

    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: `You already have a ${existingEnrollment.status} enrollment request for this club`,
      });
    }

    const enrollment = await Enrollment.create({
      student: req.user.id,
      club,
      reason,
      status: 'pending',
    });

    res.status(201).json({
      success: true,
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current student's enrollments
// @route   GET /api/enrollments/my
// @access  Private/Student
exports.getMyEnrollments = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user.id })
      .populate('club')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: enrollments.length,
      data: enrollments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get pending enrollments
// @route   GET /api/enrollments/pending
// @access  Private/Admin/Faculty
exports.getPendingEnrollments = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find({ status: 'pending' })
      .populate('student', 'name email rollNumber department phone')
      .populate('club', 'name category')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: enrollments.length,
      data: enrollments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all enrollments
// @route   GET /api/enrollments
// @access  Private/Admin/Faculty
exports.getEnrollments = async (req, res, next) => {
  try {
    const { status, club } = req.query;
    const query = {};

    if (status) query.status = status;
    if (club) query.club = club;

    const enrollments = await Enrollment.find(query)
      .populate('student', 'name email rollNumber department phone')
      .populate('club', 'name category')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: enrollments.length,
      data: enrollments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Approve enrollment request
// @route   PUT /api/enrollments/:id/approve
// @access  Private/Admin/Faculty
exports.approveEnrollment = async (req, res, next) => {
  try {
    let enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment request not found',
      });
    }

    if (enrollment.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: `Enrollment request has already been ${enrollment.status}`,
      });
    }

    enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      {
        status: 'approved',
        adminRemark: req.body.adminRemark || 'Approved',
        reviewedBy: req.user.id,
        reviewedAt: Date.now(),
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Reject enrollment request
// @route   PUT /api/enrollments/:id/reject
// @access  Private/Admin/Faculty
exports.rejectEnrollment = async (req, res, next) => {
  try {
    let enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment request not found',
      });
    }

    if (enrollment.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: `Enrollment request has already been ${enrollment.status}`,
      });
    }

    enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      {
        status: 'rejected',
        adminRemark: req.body.adminRemark || 'Rejected',
        reviewedBy: req.user.id,
        reviewedAt: Date.now(),
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};
