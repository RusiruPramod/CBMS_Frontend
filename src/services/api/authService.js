import axios from "axios";

const API_URL = "http://localhost:5000/api/auth/";

// Register user
export const register = async (formData) => {
  const res = await axios.post(API_URL + "register", formData);
  return res.data;
};

// Login user
export const login = async (formData) => {
  const res = await axios.post(API_URL + "login", formData);
  if (res.data.token) {
    localStorage.setItem("user", JSON.stringify(res.data));
  }
  return res.data;
};

// Logout user
export const logout = () => {
  localStorage.removeItem("user");
};
