import axios from 'axios';

const API = 'https://undespondingly-herculean-evan.ngrok-free.dev/api';

const login = (credentials) => {
  return axios.post(`${API}/auth/login`, credentials);
};
const register = (data) => {
  return axios.post(`${API}/auth/register`, data);
};

const forgetPassword = (data) => {
  return axios.post(`${API}/auth/user-exists`, data);
}

const resetPassword = (data) => {
  return axios.post(`${API}/auth/reset-password`, data);
}


export default { login, register,forgetPassword,resetPassword };