import api from './api';

export const progressService = {
  syncProgress: (xp: number, level: number) => api.post('/progress', { xp, level }),
};
