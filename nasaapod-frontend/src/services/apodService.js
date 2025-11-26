import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/nasaapod/api/apod';

const apodService = {
  // Get today's APOD
  getToday: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/today`);
      return response.data;
    } catch (error) {
      console.error('Error fetching today\'s APOD:', error);
      throw error;
    }
  },

  // Get APOD by date
  getByDate: async (date) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/date/${date}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching APOD by date:', error);
      throw error;
    }
  },

  // Get recent APODs
  getRecent: async (count) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/recent/${count}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching recent APODs:', error);
      throw error;
    }
  },

  // Get APODs by date range
  getByDateRange: async (startDate, endDate) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/range`, {
        params: { start: startDate, end: endDate }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching APODs by date range:', error);
      throw error;
    }
  }
};

export default apodService;