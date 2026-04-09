import axios from 'axios';

// Production backend on Render, falls back to local dev server
const API_URL = import.meta.env.VITE_API_URL || 
  (import.meta.env.DEV 
    ? 'http://localhost:4000/api' 
    : 'https://ipl-predictor-backend-mctf.onrender.com/api');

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
