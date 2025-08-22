import { apiService } from './api';

export const authService = {
  async login(email, password) {
    return apiService.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  }
};