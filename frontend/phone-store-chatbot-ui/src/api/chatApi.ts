import axios from "axios";
import type { ChatResponse } from "../types";

const API_BASE_URL = "http://localhost:8000";

export const sendChatMessage = async (
  message: string
): Promise<ChatResponse> => {
  const response = await axios.post<ChatResponse>(`${API_BASE_URL}/chat`, {
    message,
  });

  return response.data;
};