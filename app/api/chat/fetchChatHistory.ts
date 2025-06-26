import { useQuery } from "@tanstack/react-query";
import axios from "axios";

// Define types for the responses
type AiItem = {
  _id: string;
  prompt: string;
  reply: string;
};

type AiSession = {
  _id: string;
  user?: string;
  sessionId?: string;
  createdAt: string;
  responses: AiItem[];
};

type ApiResponse = {
  success: boolean;
  data: {
    llamaAiSessions: AiSession[];
  };
};

const useFetchResponses = (userId: string | null, endpoint: string) => {
  const fetchResponses = async (): Promise<ApiResponse> => {
    const response = await axios.get<ApiResponse>(
      // `${process.env.NEXT_PUBLIC_API_URL}${endpoint}${userId}`
      `${process.env.NEXT_PUBLIC_API_URL}/${endpoint}/get-response-from-db/${userId}`
    );
    return response.data;
  };

  const { data, isLoading, error, refetch } = useQuery<ApiResponse, Error>({
    queryKey: ["aiResponses", userId, endpoint],
    queryFn: fetchResponses,
    enabled: !!userId,
  });

  return {
    data: data?.data?.llamaAiSessions || [],
    isLoading,
    error,
    refetch,
  };
};

export default useFetchResponses;