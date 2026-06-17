const express = require('express');
const {
  createEnrollment,
  getMyEnrollments,
  getPendingEnrollments,
  getEnrollments,
  approveEnrollment,
  rejectEnrollment,
} = require('../controllers/enrollmentController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

// Student endpoints
router.post('/', authorize('student'), createEnrollment);
router.get('/my', authorize('student'), getMyEnrollments);

// Admin / Faculty endpoints
router.get('/pending', authorize('admin', 'faculty'), getPendingEnrollments);
router.get('/', authorize('admin', 'faculty'), getEnrollments);
router.put('/:id/approve', authorize('admin', 'faculty'), approveEnrollment);
router.put('/:id/reject', authorize('admin', 'faculty'), rejectEnrollment);

module.exports = router;
