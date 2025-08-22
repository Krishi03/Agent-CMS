const express = require('express');
const { getAllAgents, createAgent, updateAgent, deleteAgent } = require('../controllers/agentController');
const { authenticate } = require('../middleware/auth');
const { agentValidation, validateRequest } = require('../middleware/validation');

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.get('/', getAllAgents);
router.post('/', agentValidation, validateRequest, createAgent);
router.put('/:id', agentValidation, validateRequest, updateAgent);
router.delete('/:id', deleteAgent);

module.exports = router;