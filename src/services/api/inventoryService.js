import axios from "axios";

const API_URL = "http://localhost:5000/api/inventory/";

const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.token ? { Authorization: `Bearer ${user.token}` } : {};
};

export const getInventory = async () => {
  const res = await axios.get(API_URL, { headers: getAuthHeader() });
  return res.data;
};

export const addInventory = async (data) => {
  const res = await axios.post(API_URL, data, { headers: getAuthHeader() });
  return res.data;
};

export const deleteInventory = async (id) => {
  const res = await axios.delete(API_URL + id, { headers: getAuthHeader() });
  return res.data;
};
