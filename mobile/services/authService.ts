import api from './api';

export const authService = {
  login: (creds: any) => api.post('/auth/login', creds),
  register: (creds: any) => api.post('/auth/register', creds),
};
