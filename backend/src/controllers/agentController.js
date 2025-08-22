const Agent = require('../models/Agent');

const getAllAgents = async (req, res) => {
  try {
    const agents = await Agent.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: agents,
      message: 'Agents retrieved successfully'
    });
  } catch (error) {
    console.error('Get agents error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve agents'
    });
  }
};

const createAgent = async (req, res) => {
  try {
    const { name, email, mobileNumber, countryCode, password } = req.body;

    // Check if agent with email already exists
    const existingAgent = await Agent.findOne({ email });
    if (existingAgent) {
      return res.status(400).json({
        success: false,
        message: 'Agent with this email already exists'
      });
    }

    const agent = new Agent({
      name,
      email,
      mobileNumber,
      countryCode,
      password
    });

    await agent.save();

    res.status(201).json({
      success: true,
      data: agent,
      message: 'Agent created successfully'
    });
  } catch (error) {
    console.error('Create agent error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create agent'
    });
  }
};

const updateAgent = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const agent = await Agent.findByIdAndUpdate(id, updateData, { 
      new: true, 
      runValidators: true 
    });

    if (!agent) {
      return res.status(404).json({
        success: false,
        message: 'Agent not found'
      });
    }

    res.json({
      success: true,
      data: agent,
      message: 'Agent updated successfully'
    });
  } catch (error) {
    console.error('Update agent error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update agent'
    });
  }
};

const deleteAgent = async (req, res) => {
  try {
    const { id } = req.params;

    const agent = await Agent.findByIdAndDelete(id);
    if (!agent) {
      return res.status(404).json({
        success: false,
        message: 'Agent not found'
      });
    }

    res.json({
      success: true,
      message: 'Agent deleted successfully'
    });
  } catch (error) {
    console.error('Delete agent error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete agent'
    });
  }
};

module.exports = {
  getAllAgents,
  createAgent,
  updateAgent,
  deleteAgent
};