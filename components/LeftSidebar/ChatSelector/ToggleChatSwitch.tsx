// // // for dynamic now 100% previous code:-
// import React, { useEffect } from "react";
// import { FaAngleDown } from "react-icons/fa";
// import { RootReducerType, store } from "@/hooks/store";
// import { changeChat } from "@/hooks/ui/controller";
// import { clearMessages } from "@/hooks/chat/controller";
// import { useRouter } from "next/navigation";
// import { useSelector, useDispatch } from "react-redux";
// import { fetchModels } from "@/hooks/chatModels/controller";
// import Loading from "@/components/Loading";

// const ToggleChatSwitch: React.FC = () => {
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const currChat = useSelector((state: RootReducerType) => state?.ui?.currChat);
//   const { models, loading } = useSelector(
//     (state: RootReducerType) => state?.chatModels
//   );

//   useEffect(() => {
//     dispatch(fetchModels() as any);
//   }, [dispatch]);

//   const excludedTitles = ["Qwen-2.5-Coder-32B", "Stable-Diffusion"];

//   // Filter and sort models for the dropdown only
//   const dropdownModels = models
//     .filter((model) => model?.enabled && !excludedTitles.includes(model?.title))
//     .sort((a, b) => a?.title.localeCompare(b?.title));
//     // Put default model at the top:-
//     // .sort((a, b) => {
//     //   if (a?.default) return -1;
//     //   if (b?.default) return 1;
//     //   return a?.title.localeCompare(b?.title);});

//   const enabledModels = models.filter((model) => model?.enabled);
//   const selectedModel = enabledModels.find((m) => m?.title === currChat);
//   const defaultModel = enabledModels.find((m) => m?.default);
//   const fallbackModel = defaultModel || enabledModels[0];

//   // Get the stored chat from localStorage
//   const restoreChat = localStorage.getItem("storeChat");

//   useEffect(() => {
//     if (!selectedModel && fallbackModel) {
//       store.dispatch(changeChat(fallbackModel?.title));
//       localStorage.setItem("currChat", fallbackModel?.title);
//     }
//   }, [selectedModel, fallbackModel, restoreChat, dropdownModels]);

//   const handleChatChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
//     const selectedChat = event.target.value;
//     store.dispatch(changeChat(selectedChat));
//     localStorage.setItem("currChat", selectedChat);
//     localStorage.setItem("storeChat", selectedChat || ""); // Store the current chat
//     store.dispatch(clearMessages());
//     router.replace("/");
//   };

//   if (!fallbackModel) return <></>;

//   return (
//     <div>
//       <div className="relative my-4 md:my-3">
//         <select
//           value={
//             currChat && dropdownModels.some((m) => m.title === currChat)
//               ? currChat
//               : restoreChat && dropdownModels.some((m) => m.title === restoreChat)
//               ? restoreChat
//               : fallbackModel?.title
//           }
//           onChange={handleChatChange}
//           className="appearance-none block w-full rounded-xl py-[9px] shadow px-4 pr-8 leading-tight focus:outline-none bg-n-1 dark:bg-n-6 hover:dark:bg-n-5 dark:text-n-2 transition duration-300 ease-in-out cursor-pointer normal-case text-sm"
//         >
//           {loading ? (
//             <option>Loading...</option>
//           ) : (
//             dropdownModels.map((model) => (
//               <option
//                 key={model?._id}
//                 value={model?.title}
//                 className="normal-case text-sm"
//               >
//                 {model?.nickName}
//                 <span>{currChat === model?.title || restoreChat === model.title ? '✔ ' : ''}</span>
//               </option>
//             ))
//           )}
//         </select>
//         <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700 dark:text-n-2">
//           <FaAngleDown className="h-3 w-3" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ToggleChatSwitch;

















"use client";

import { useEffect, useState } from "react";
import { Listbox } from "@headlessui/react";
import { FaAngleDown } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { RootReducerType, store } from "@/hooks/store";
import { fetchModels } from "@/hooks/chatModels/controller";
import { changeChat } from "@/hooks/ui/controller";
import { clearMessages } from "@/hooks/chat/controller";

export default function ToggleChatSwitch() {
  const dispatch = useDispatch();
  const router = useRouter();

  const currChat = useSelector((state: RootReducerType) => state.ui.currChat);
  const { models, loading } = useSelector(
    (state: RootReducerType) => state.chatModels
  );

  const excludedTitles = ["Qwen-2.5-Coder-32B", "Stable-Diffusion"];
  const filteredModels = models
    .filter((m) => m?.enabled && !excludedTitles.includes(m?.title))
    .sort((a, b) => a.title.localeCompare(b.title));

  const selectedModel = filteredModels.find((m) => m.title === currChat);
  const [selected, setSelected] = useState(selectedModel || null);

  useEffect(() => {
    dispatch(fetchModels() as any);
  }, [dispatch]);

  useEffect(() => {
    if (selectedModel) {
      setSelected(selectedModel);
    }
  }, [selectedModel]);

  const handleSelect = (model: any) => {
    setSelected(model);
    store.dispatch(changeChat(model?.title));
    localStorage.setItem("currChat", model?.title);
    localStorage.setItem("storeChat", model?.title);
    store.dispatch(clearMessages());
    router.replace("/");
  };

  return (
    <div className="w-full relative my-4 md:my-3">
      <Listbox value={selected} onChange={handleSelect}>
        <div className="relative">
          <Listbox.Button className="relative w-full cursor-pointer rounded-xl bg-n-1 dark:bg-n-6 hover:dark:bg-n-5 dark:text-n-2 py-[9px] pl-4 pr-8 text-left shadow text-sm">
            <span className="block truncate">Select model</span>
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
              <FaAngleDown className="h-3 w-3 text-gray-400" />
            </span>
          </Listbox.Button>

          <Listbox.Options className="absolute mt-1 max-h-fit w-full overflow-auto rounded-xl bg-white dark:bg-n-6 py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm z-50">
            {loading ? (
              <div className="px-4 py-2 text-gray-400">Loading...</div>
            ) : (
              filteredModels.map((model) => (
                <Listbox.Option
                  key={model?._id}
                  className={({ active }) =>
                    `relative mx-2 rounded-md cursor-pointer select-none py-2 pl-3 pr-4 ${
                      active ? "bg-n-2 dark:bg-n-2 text-black" : "text-gray-700 dark:text-white"
                    }`
                  }
                  value={model}
                >
                  {({ selected }) => (
                    <>
                      <span className={`block truncate normal-case text-sm ${selected ? "font-semibold" : "font-normal"}`}>
                        {model?.nickName || model?.title}
                      </span>
                      {selected ? (
                        <span className="absolute right-2 top-[0.4rem] text-n-7">✔</span>
                      ) : null}
                    </>
                  )}
                </Listbox.Option>
              ))
            )}
          </Listbox.Options>
        </div>
      </Listbox>
    </div>
  );
}