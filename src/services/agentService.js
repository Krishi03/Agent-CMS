import { apiService } from './api';

export const agentService = {
  async getAllAgents() {
    return apiService.request('/agents');
  },

  async createAgent(agentData) {
    return apiService.request('/agents', {
      method: 'POST',
      body: JSON.stringify(agentData)
    });
  },

  async updateAgent(id, agentData) {
    return apiService.request(`/agents/${id}`, {
      method: 'PUT',
      body: JSON.stringify(agentData)
    });
  },

  async deleteAgent(id) {
    return apiService.request(`/agents/${id}`, {
      method: 'DELETE'
    });
  }
};