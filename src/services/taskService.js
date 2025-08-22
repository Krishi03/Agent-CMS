import { apiService } from './api';

export const taskService = {
  async distributeTasksFromCSV(csvData) {
    // For real implementation, this would be handled by file upload
    // This is a placeholder for the mock implementation
    return apiService.request('/tasks/distribute', {
      method: 'POST',
      body: JSON.stringify({ csvData })
    });
  },

  async distributeTasksFromFile(file) {
    return apiService.uploadFile('/tasks/distribute', file);
  },

  async getTasksByAgent(agentId) {
    return apiService.request(`/tasks/agent/${agentId}`);
  },

  async getAllTasks() {
    return apiService.request('/tasks');
  }
};