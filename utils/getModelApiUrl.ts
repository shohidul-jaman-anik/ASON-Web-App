import { toast } from "react-hot-toast";

interface AiModel { 
  _id: string;
  title: string;
  enabled: boolean;
  default: boolean;
  add: string;
  history: string;
  delete: string;
}

const baseUrl: string = process.env.NEXT_PUBLIC_API_URL || "";

export const getModelApiUrl = (
  anonymously: string,
  model: string,
  user: any,
  models: AiModel[],
): string => {
  const enabledModels = models.filter((m) => m?.enabled === true);
  const selectedModel = enabledModels.find((m) => m?.title === model); 
  console.log({anonymously})

  if (!selectedModel) {
    toast.error("Selected model not found.");
    throw new Error("Selected model not found.");
  }

  if (user?.email) {
    if (!selectedModel?.add) {
      toast.error("Authenticated model endpoint is missing.");
      throw new Error("Authenticated model endpoint is missing.");
    }
    return `${baseUrl}${selectedModel.add}`;
  } else {
    if (!anonymously) {
      toast.error("Anonymous model endpoint is missing.");
      throw new Error("Anonymous model endpoint is missing.");
    }
    return `${baseUrl}${anonymously}`;
  }
};