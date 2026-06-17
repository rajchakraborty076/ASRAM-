const express = require('express');
const {
  getNotices,
  getNotice,
  createNotice,
  updateNotice,
  deleteNotice,
} = require('../controllers/noticeController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public viewing (students/guests can view active notices)
// Note: inside the controller we check if req.user is admin/faculty, otherwise filter out expired/inactive ones.
// Therefore, we make protect optional or we can check if they are logged in.
// Let's use protect optional, which is simple: we pass it if token exists, but don't force login for GET.
// Or we can just protect it and make notices available to all logged in students, faculty and admins. Let's look at use case:
// "Student opens website, registers/logs in, Student dashboard opens, notices/announcements are loaded".
// Protecting them for all logged-in users is safe and correct.
router.use(protect);

router.route('/')
  .get(getNotices)
  .post(authorize('admin', 'faculty'), createNotice);

router.route('/:id')
  .get(getNotice)
  .put(authorize('admin', 'faculty'), updateNotice)
  .delete(authorize('admin', 'faculty'), deleteNotice);

module.exports = router;
