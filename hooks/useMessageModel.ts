import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { changeChat } from "@/hooks/ui/controller";
import { RootReducerType, store } from "@/hooks/store";
import { useRouter } from "next/navigation";
import { clearMessages } from "@/hooks/chat/controller";


export const useMessageModel = (setShowPhotoGenerator?: (value: boolean) => void) => {
  const [activeModel, setActiveModel] = useState<string>("");
  const dispatch = useDispatch();
  const currChat = useSelector((e: RootReducerType) => e?.ui.currChat);
  const router = useRouter();

  const { models } = useSelector((state: RootReducerType) => state?.chatModels);
  const enabledModels = models.filter((model) => model?.enabled);
  const selectedImages = enabledModels.find((m) => m?.title === "Stable-Diffusion");
  const selectedCoder = enabledModels.find((m) => m?.title === "Qwen-2.5-Coder-32B");
  const selectedDefault = enabledModels.find((m) => m?.default);

  useEffect(() => {
    if (currChat === "Qwen-2.5-Coder-32B") {
      setActiveModel("qwen-coder");
    } else if (currChat === "Stable-Diffusion") {
      setActiveModel("create-image");
    } else {
      setActiveModel("");
    }
  }, [currChat]);

  const handleModelChange = async ({ modelName }: { modelName: string }) => {
    // If clicking the already active model, reset to default state:-
    if (activeModel === modelName) {
      setShowPhotoGenerator?.(false);
      const restoreChat = localStorage.getItem("storeChat") || ("");
      dispatch(changeChat(restoreChat)); // Reset to stored or default chat
      localStorage.setItem("currChat", restoreChat);
      setActiveModel("");
      store.dispatch(clearMessages());
      router.replace("/");
    }
    // Select new model
    else if (modelName === "create-image") {
      setShowPhotoGenerator?.(true);
      dispatch(changeChat("Stable-Diffusion"));
      localStorage.setItem("currChat", "Stable-Diffusion");
      setActiveModel("create-image");
      store.dispatch(clearMessages());
      router.replace("/");
    } 
    else if (modelName === "qwen-coder") {
      setShowPhotoGenerator?.(false);
      dispatch(changeChat("Qwen-2.5-Coder-32B"));
      localStorage.setItem("currChat", "Qwen-2.5-Coder-32B");
      setActiveModel("qwen-coder");
      store.dispatch(clearMessages());
      router.replace("/");
    }
  };

  return { activeModel, handleModelChange, selectedImages, selectedCoder };
};