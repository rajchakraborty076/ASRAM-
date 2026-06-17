const User = require('../models/User');
const Club = require('../models/Club');
const Enrollment = require('../models/Enrollment');
const Notice = require('../models/Notice');
const Facility = require('../models/Facility');
const Event = require('../models/Event');

// @desc    Get admin statistics summary
// @route   GET /api/dashboard/admin-summary
// @access  Private/Admin/Faculty
exports.getAdminSummary = async (req, res, next) => {
  try {
    const studentCount = await User.countDocuments({ role: 'student' });
    const facultyCount = await User.countDocuments({ role: 'faculty' });
    const clubCount = await Club.countDocuments();
    const eventCount = await Event.countDocuments();
    const noticeCount = await Notice.countDocuments();
    const facilityCount = await Facility.countDocuments();
    
    const pendingEnrollmentCount = await Enrollment.countDocuments({ status: 'pending' });
    const approvedEnrollmentCount = await Enrollment.countDocuments({ status: 'approved' });

    // Recent club enrollments
    const recentEnrollments = await Enrollment.find()
      .populate('student', 'name email rollNumber department')
      .populate('club', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    // Recent students
    const recentStudents = await User.find({ role: 'student' })
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      data: {
        counts: {
          students: studentCount,
          faculty: facultyCount,
          clubs: clubCount,
          events: eventCount,
          notices: noticeCount,
          facilities: facilityCount,
          pendingEnrollments: pendingEnrollmentCount,
          approvedEnrollments: approvedEnrollmentCount,
        },
        recentEnrollments,
        recentStudents,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get student statistics summary
// @route   GET /api/dashboard/student-summary
// @access  Private/Student
exports.getStudentSummary = async (req, res, next) => {
  try {
    const studentId = req.user.id;

    const approvedCount = await Enrollment.countDocuments({
      student: studentId,
      status: 'approved',
    });

    const pendingCount = await Enrollment.countDocuments({
      student: studentId,
      status: 'pending',
    });

    const activeNoticesCount = await Notice.countDocuments({
      isActive: true,
      $or: [
        { expiryDate: { $exists: false } },
        { expiryDate: null },
        { expiryDate: { $gte: new Date() } },
      ],
    });

    const upcomingEventsCount = await Event.countDocuments({
      isActive: true,
      eventDate: { $gte: new Date() },
    });

    // Recent notices
    const recentNotices = await Notice.find({
      isActive: true,
      $or: [
        { expiryDate: { $exists: false } },
        { expiryDate: null },
        { expiryDate: { $gte: new Date() } },
      ],
    })
      .populate('publishedBy', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    // Upcoming events
    const upcomingEvents = await Event.find({
      isActive: true,
      eventDate: { $gte: new Date() },
    })
      .populate('club', 'name')
      .sort({ eventDate: 1 })
      .limit(5);

    // User's enrollments
    const myRecentEnrollments = await Enrollment.find({ student: studentId })
      .populate('club', 'name category coordinatorName')
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      data: {
        counts: {
          approvedClubs: approvedCount,
          pendingClubs: pendingCount,
          activeNotices: activeNoticesCount,
          upcomingEvents: upcomingEventsCount,
        },
        recentNotices,
        upcomingEvents,
        myRecentEnrollments,
      },
    });
  } catch (error) {
    next(error);
  }
};
