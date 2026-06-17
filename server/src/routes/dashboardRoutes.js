const express = require('express');
const { getAdminSummary, getStudentSummary } = require('../controllers/dashboardController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/admin-summary', authorize('admin', 'faculty'), getAdminSummary);
router.get('/student-summary', authorize('student'), getStudentSummary);

module.exports = router;
