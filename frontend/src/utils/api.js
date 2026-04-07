import axios from 'axios';

// Uses VITE_API_URL in production (set in Vercel), falls back to localhost in dev
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export const predictMatch = async (teamA, teamB) => {
  try {
    const response = await axios.post(`${API_URL}/predict`, { teamA, teamB });
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.error || 'Prediction failed');
    }
    throw new Error('Could not connect to the server');
  }
};
