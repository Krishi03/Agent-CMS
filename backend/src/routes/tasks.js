const express = require('express');
const { getAllTasks, getTasksByAgent, distributeTasksFromCSV } = require('../controllers/taskController');
const { authenticate } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.get('/', getAllTasks);
router.get('/agent/:agentId', getTasksByAgent);
router.post('/distribute', upload.single('csvFile'), distributeTasksFromCSV);

module.exports = router;