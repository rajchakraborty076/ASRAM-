const Notice = require('../models/Notice');

// @desc    Get all notices
// @route   GET /api/notices
// @access  Public
exports.getNotices = async (req, res, next) => {
  try {
    const { category, priority, isActive, search } = req.query;
    const query = {};

    if (category) query.category = category;
    if (priority) query.priority = priority;
    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    // Filter out expired notices if non-admin queries it
    if (!req.user || req.user.role === 'student') {
      query.isActive = true;
      query.$or = [
        { expiryDate: { $exists: false } },
        { expiryDate: null },
        { expiryDate: { $gte: new Date() } },
      ];
    }

    if (search) {
      const searchRegex = { $regex: search, $options: 'i' };
      if (query.$or) {
        query.$and = [
          { $or: query.$or },
          { $or: [{ title: searchRegex }, { description: searchRegex }] }
        ];
        delete query.$or;
      } else {
        query.$or = [
          { title: searchRegex },
          { description: searchRegex },
        ];
      }
    }

    const notices = await Notice.find(query)
      .populate('publishedBy', 'name role')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: notices.length,
      data: notices,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single notice
// @route   GET /api/notices/:id
// @access  Public
exports.getNotice = async (req, res, next) => {
  try {
    const notice = await Notice.findById(req.params.id).populate('publishedBy', 'name role');

    if (!notice) {
      return res.status(404).json({
        success: false,
        message: `Notice not found with id of ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      data: notice,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new notice
// @route   POST /api/notices
// @access  Private/Admin/Faculty
exports.createNotice = async (req, res, next) => {
  try {
    req.body.publishedBy = req.user.id;

    const notice = await Notice.create(req.body);

    res.status(201).json({
      success: true,
      data: notice,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update notice
// @route   PUT /api/notices/:id
// @access  Private/Admin/Faculty
exports.updateNotice = async (req, res, next) => {
  try {
    let notice = await Notice.findById(req.params.id);

    if (!notice) {
      return res.status(404).json({
        success: false,
        message: `Notice not found with id of ${req.params.id}`,
      });
    }

    notice = await Notice.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: notice,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete notice
// @route   DELETE /api/notices/:id
// @access  Private/Admin/Faculty
exports.deleteNotice = async (req, res, next) => {
  try {
    const notice = await Notice.findById(req.params.id);

    if (!notice) {
      return res.status(404).json({
        success: false,
        message: `Notice not found with id of ${req.params.id}`,
      });
    }

    await Notice.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};
