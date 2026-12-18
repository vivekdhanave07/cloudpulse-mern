import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/incidents',
});

export const fetchIncidents = (filters = {}) => API.get('/', { params: filters });
export const createIncident = (data) => API.post('/', data);
export const updateIncident = (id, data) => API.patch(`/${id}`, data);
export const deleteIncident = (id) => API.delete(`/${id}`);