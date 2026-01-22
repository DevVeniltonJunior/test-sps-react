import axios from "axios";
import { Config } from "../config";
import { authService } from "./AuthService";

const API_URL = Config.API_URL;

function getAuthHeaders() {
  const token = authService?.getToken?.();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

class UserService {
  async list(filters, orderBy, limit, page) {
    const headers = getAuthHeaders();
    const queryParams = []

    if (filters) queryParams.push(`filter=${filters}`)
    if (orderBy) queryParams.push(`orderBy=${orderBy}`)
    if (limit) queryParams.push(`limit=${limit}`)
    if (page) queryParams.push(`page=${page}`)
    const queryString = queryParams.length ? `?${queryParams.join('&')}` : '';

    const users = await axios.get(`${API_URL}/users${queryString}`, { headers });
    return users;
  }

  async create(data) {
    const headers = { 'Content-Type': 'application/json', ...getAuthHeaders() };
    const response = await axios.post(`${API_URL}/user`, data, { headers });
    return response;
  }

  async delete(id) {
    const headers = getAuthHeaders();
    const response = await axios.delete(`${API_URL}/user/${id}`, { headers });
    return response;
  }

  async update(id, data) {
    const headers = getAuthHeaders();
    const response = await axios.put(`${API_URL}/user/${id}`, data, { headers });
    return response;
  }
}

export default UserService;
