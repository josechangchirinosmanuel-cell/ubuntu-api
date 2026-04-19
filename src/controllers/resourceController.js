const { query } = require('../config/database');

/**
 * @desc Get all resources
 * @route GET /api/resources
 * @access Public (or protected depending on auth middleware, leaving public to match current)
 */
const getResources = async (req, res, next) => {
  try {
    const result = await query(
      'SELECT id, title, filename, url, size, category, icon_type, created_at FROM resources ORDER BY id ASC'
    );
    
    // We send success true and data matching the frontend
    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Error fetching resources:', error);
    next(error);
  }
};

module.exports = {
  getResources
};
