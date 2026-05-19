import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/wrestlers/";

export const getWrestlers = async () => {
  const response = await axios.get(API_URL);

  return response.data;
};

export const deleteWrestler = async (id: number) => {
  await axios.delete(`${API_URL}${id}/`);
};
