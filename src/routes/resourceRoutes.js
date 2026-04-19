const { Router } = require('express');
const { getResources } = require('../controllers/resourceController');

const router = Router();

// GET /api/resources
router.get('/', getResources);

module.exports = router;
