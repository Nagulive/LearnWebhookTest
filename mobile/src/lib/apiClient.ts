import axios from 'axios';
import { Platform } from 'react-native';

// For Android emulators, 10.0.2.2 points to the host machine's localhost.
// For iOS simulators or physical devices on the same network, you'd use your computer's IP address.
const API_BASE_URL = Platform.OS === 'android'
    ? 'http://10.0.2.2:5005/api'
    : 'http://localhost:5005/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
