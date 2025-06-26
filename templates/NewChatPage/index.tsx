"use client";

import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import Chat from "@/components/Chat";
import PhotoGeneratorPage from "@/templates/PhotoGeneratorPage";
import { useSelector, useDispatch } from "react-redux";
import { RootReducerType } from "@/hooks/store";
import { fetchModels } from "@/hooks/chatModels/controller";

const NewChatPage = () => {
  const dispatch = useDispatch();
  const [showPhotoGenerator, setShowPhotoGenerator] = useState(false);
  const currChat = useSelector((e: RootReducerType) => e?.ui?.currChat);
  const { models, anonymously } = useSelector((state: RootReducerType) => state?.chatModels);

  const enabledModels = models.filter((model) => model?.enabled === true);
  const isModelAvailable = enabledModels.some((model) => model?.title === currChat);

  useEffect(() => {
    dispatch(fetchModels() as any);
  }, [dispatch]);

  useEffect(() => {
    // Only show PhotoGeneratorPage for Stable-Diffusion
    if (currChat === "Stable-Diffusion") {
      setShowPhotoGenerator(true);
    } else {
      setShowPhotoGenerator(false);
    }
  }, [currChat]);

  return (
    <Layout>
      {isModelAvailable && (
        <>
          {!showPhotoGenerator ? (
            <Chat
              model={currChat}
              background="/AsonBanner1.png"
              newChat
              setShowPhotoGenerator={setShowPhotoGenerator}
              anonymously={anonymously}
            />
          ) : (
            <PhotoGeneratorPage
              model={currChat}
              background="/AsonBanner1.png"
              newChat
              setShowPhotoGenerator={setShowPhotoGenerator}
            />
          )}
        </>
      )}
    </Layout>
  );
};

export default NewChatPage;











// when another model come which not give us same response:-
// "use client";

// import Layout from "@/components/Layout";
// import Chat from "@/components/Chat";
// import PhotoEditorPage from "@/templates/PhotoEditorPage";
// import PhotoGeneratorPage from "@/templates/PhotoGeneratorPage";
// import SecondAi from "@/components/Chat/SecondAi";
// import { useSelector } from "react-redux";
// import { RootReducerType } from "@/hooks/store";

// const CHAT_MODELS = [
//   "Deepseek R1 70B",
//   "Llama 3.3 70B",
//   "Qwen QwQ 32B",
//   "Qwen 2.5 Coder 32B",
// ];

// const COMPONENT_MAP: Record<string, React.FC<any>> = {
//   "Llama3-8b-8192": PhotoGeneratorPage,
//   "Qween-QWQ-32b": SecondAi,
//   // Add other model-component mappings here
// };

// const NewChatPage = () => {
//   const currChat = useSelector((e: RootReducerType) => e?.ui?.currChat);
//   const { models } = useSelector((state: RootReducerType) => state?.chatModels);

//   // Get the selected model
//   const enabledModels = models.filter((model) => model?.enabled === true);
//   const selectedModel = enabledModels.find((m) => m?.title === currChat);

//   // Check if the selected model is in CHAT_MODELS (if yes, always use Chat component)
//   const useChatComponent = selectedModel && CHAT_MODELS.includes(selectedModel.title);

//   // Find the correct component (if not in CHAT_MODELS, pick from COMPONENT_MAP)
//   const SelectedComponent = useChatComponent
//     ? Chat
//     : selectedModel
//     ? COMPONENT_MAP[selectedModel.title] || Chat // Default to Chat if no mapping found
//     : Chat;

//   return (
//     <Layout>
//       <SelectedComponent model={currChat} background="/AsonBanner1.png" newChat />
//     </Layout>
//   );
// };

// export default NewChatPage;

