const Task = require('../models/Task');
const Agent = require('../models/Agent');
const { parseCSVFile } = require('../utils/csvParser');

const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate('assignedTo', 'name email').sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: tasks,
      message: 'Tasks retrieved successfully'
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve tasks'
    });
  }
};

const getTasksByAgent = async (req, res) => {
  try {
    const { agentId } = req.params;
    const tasks = await Task.find({ assignedTo: agentId }).sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: tasks,
      message: 'Agent tasks retrieved successfully'
    });
  } catch (error) {
    console.error('Get agent tasks error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve agent tasks'
    });
  }
};

const distributeTasksFromCSV = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    // Parse CSV file
    const csvData = await parseCSVFile(req.file.path);
    
    if (csvData.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid data found in CSV file'
      });
    }

    // Get available agents (limit to first 5 as per requirements)
    const agents = await Agent.find().limit(5);
    
    if (agents.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No agents available for task distribution'
      });
    }

    // Distribute tasks equally among agents
    const tasksPerAgent = Math.floor(csvData.length / agents.length);
    const remainingTasks = csvData.length % agents.length;

    const distributedTasks = [];
    let taskIndex = 0;

    for (let agentIndex = 0; agentIndex < agents.length; agentIndex++) {
      const agent = agents[agentIndex];
      const numberOfTasks = tasksPerAgent + (agentIndex < remainingTasks ? 1 : 0);

      for (let i = 0; i < numberOfTasks; i++) {
        if (taskIndex < csvData.length) {
          const taskData = csvData[taskIndex];
          const task = new Task({
            firstName: taskData.firstName,
            phone: taskData.phone,
            notes: taskData.notes || '',
            assignedTo: agent._id
          });

          await task.save();
          distributedTasks.push(task);
          taskIndex++;
        }
      }
    }

    res.json({
      success: true,
      data: distributedTasks,
      message: `Successfully distributed ${distributedTasks.length} tasks among ${agents.length} agents`
    });
  } catch (error) {
    console.error('Distribute tasks error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to distribute tasks'
    });
  }
};

module.exports = {
  getAllTasks,
  getTasksByAgent,
  distributeTasksFromCSV
};