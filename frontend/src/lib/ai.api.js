// src/lib/ai.api.js
import { axiosInstance } from "./axios";

export const fetchAIRecommendations = async (payload) => {
  const response = await axiosInstance.post("/ai/chat", payload);
  return response.data;
};
