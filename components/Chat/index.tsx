// Final Final Final pre no delete ever:-
// "use client";
// import { createContext, useState, useEffect, useRef } from "react";
// import Image from "@/components/Image";
// import Message from "@/components/Message";
// import ChatMessages from "@/components/Message/chat-messages";
// import { useMediaQuery } from "react-responsive";
// import Head from "./Head";
// import NewChat from "./NewChat";
// import { useSelector, useDispatch } from "react-redux";
// import { useRouter } from "next/navigation";
// import Loading from "../Loading";
// import useFetchSingleData from "app/api/chat/fetchSingleGroq";
// import {
//   setMessages,
//   addMessage,
//   updateMessage,
//   clearMessages,
// } from "@/hooks/chat/controller";
// import { toast } from "react-hot-toast";
// import { useSession } from "next-auth/react";

// export const ShareChatContext = createContext<{
//   shareVisible: boolean;
//   handleClick: () => void;
// } | null>(null);

// interface ChatProps {
//   newChat?: boolean;
//   sessionId?: string;
//   background?: string;
//   generationMessage?: boolean;
//   typeChat?: string;
//   model?: string;
//   children?: React.ReactNode;
// }

// const Chat = ({
//   newChat,
//   background,
//   generationMessage,
//   typeChat,
//   children,
//   sessionId,
//   model,
// }: ChatProps) => {
//   const isTablet = useMediaQuery({
//     query: "(max-width: 1179px)",
//   });

//   const router = useRouter();
//   const dispatch = useDispatch();
//   const [shareVisible, setShareVisible] = useState(false);
//   const [visible, setVisible] = useState(true);
//   const messagesEndRef = useRef<HTMLDivElement | null>(null);
//   const chatContainerRef = useRef<HTMLDivElement>(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState<string>("");
//   const user = useSelector((state: any) => state.user.data);
//   const messages = useSelector((state: any) => state.messages.messages);
//   const { chat, singleLoading, singleError, singleRefetch } =
//     useFetchSingleData("groq" , sessionId || "");   //model
//   const { data: session } = useSession();

//   const handleClick = () => {
//     setShareVisible(!shareVisible);
//   };

//   useEffect(() => {
//     if (sessionId && chat) {
//       if (!chat.responses || chat?.responses?.length === 0) {
//         router.push('/');
//         dispatch(clearMessages());
//         return;
//       }
//       dispatch(setMessages(chat?.responses ?? []));

//       setTimeout(() => {
//         messagesEndRef.current?.scrollIntoView();

//         // if (chatContainerRef.current) {
//         //   chatContainerRef.current.scrollTop = 0; // Scroll to the top
//         // }
//       }, 0);
//     }
//   }, [sessionId, chat, dispatch, router]);

//   useEffect(() => {
//     if (singleError && !singleLoading) {
//       singleRefetch();
//       dispatch(clearMessages());
//     }
//   }, [singleError, dispatch, singleRefetch, singleLoading]);

//   // Handle message submission
//   const handleSubmit = async () => {
//     if (!message.trim()) return;

//     try {
//       setLoading(true);
//       dispatch(addMessage({ prompt: message }));
//       setMessage("");

//     const baseUrl = process.env.NEXT_PUBLIC_API_URL;
//     const endpoint = user?.email ? "get-response" : "get-response-anonymously";
//     const apiUrl = `${baseUrl}/${model}/${endpoint}`;

//       const payload = user?.email
//         ? {
//             user: user?._id,
//             prompt: message,
//             ...(sessionId ? { sessionId: sessionId } : {}), // if available
//           }
//         : { prompt: message };

//       const res = await fetch(apiUrl, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await res.json();
//       if (data?.success === false) {
//         const errorMessage: string = typeof data?.message === "string" ? data.message : "Unknown error";
//         toast.error(errorMessage);
//         dispatch(updateMessage({ err: errorMessage }));
//       }

//       if (data?.success === true) {
//         if (user?._id && data?.data?.sessionId ) {
//           router.push(`/chat/${model}/${data?.data?.sessionId}`);
//         }

//         dispatch(
//           updateMessage({
//             reply: data?.data?.reply || "Sorry, I couldn’t understand.",
//             search_results: data?.data?.search_results || [],
//           })
//         );
//       }

//       // setMessage("");
//     } catch (error: any) {
//       console.error("Error:", error);
//       if (error) {
//         toast.error(typeof error === "string" ? error : error?.message || "Something went wrong!");
//         dispatch(updateMessage({ err: typeof error === "string" ? error : error?.message || "Unknown error" }));
//         setMessage("");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   console.log(message)

//   // useEffect(() => {
//   //   const container = chatContainerRef.current;
//   //   if (!container) return;

//   //   // Check if user is near the bottom of the chat
//   //   const isNearBottom =
//   //     container.scrollHeight - container.scrollTop <=
//   //     container.clientHeight + 100;

//   //   if (isNearBottom) {
//   //     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   //   }
//   // }, [messages]);

// // const [isFirstLoad, setIsFirstLoad] = useState(true);
// // const prevMessageCount = useRef(messages?.length);

// // useEffect(() => {
// //   if (!chatContainerRef.current) return;

// //   const chatContainer = chatContainerRef.current;
// //   const isNewMessageAdded = messages.length > prevMessageCount.current;

// //   if (isFirstLoad) {
// //     // Scroll to bottom on first load
// //     chatContainer.scrollTop = chatContainer.scrollHeight;
// //     setIsFirstLoad(false);
// //   } else if (isNewMessageAdded) {
// //     // Scroll to top when a new message is added
// //     chatContainer.scrollTop = 0;
// //   }

// //   // Update previous message count for next render
// //   prevMessageCount.current = messages.length;
// // }, [messages, isFirstLoad]);

//   useEffect(() => {
//     if (messagesEndRef.current) {
//       messagesEndRef.current.scrollIntoView({
//         // behavior: "smooth",
//         block: "start",
//       });
//     }
//   }, [messages]);

//   return (
//     <>
//       <ShareChatContext.Provider value={{ shareVisible, handleClick }}>
//         <div className="flex !bg-n-1 dark:!bg-n-6">
//           <div
//             className={`overflow-y-auto relative flex flex-col flex-1 max-h-full overflow-hidden transition-[padding] ${
//               visible ? "pr-0 xl:pr-0" : ""
//             }`}
//           >
//             {
//               // (singleLoading || loading) ? (
//               //   <div className="h-[calc(100vh-160px)] flex items-center justify-center">
//               //     <Loading />
//               //   </div>
//               // ) :
//               singleError ? (
//                 <div className="h-[calc(100vh-160px)] flex items-center justify-center text-red-500 text-center">
//                   Something went wrong!
//                 </div>
//               ) : messages?.length > 0 ? (
//                 // h-[calc(100vh-175px)]
//                 <div
//                 ref={chatContainerRef}
//                   className={`h-[calc(100vh-160px)] pl-24 overflow-y-auto ${
//                     session ? "pt-9" : "pt-20"
//                   }`}
//                 >
//                   <ChatMessages
//                     messages={messages}
//                     // sessionId={chat?.sessionId}
//                     isTyping={loading}
//                   />
//                   <div ref={messagesEndRef} />
//                 </div>
//               ) : (
//                 // h-[calc(100vh-210px)]
//                 <div className="grow relative flex items-center justify-center overflow-y-auto h-[calc(100vh-160px)] scroll-smooth scrollbar-none">
//                   <div
//                   // className="absolute top-0 left-0 right-0 h-64 max-h-950:h- max-h-850:h-40 md:h-36 "
//                   className={`absolute top-0 left-0 right-0 ${
//                     session ? "h-64 max-h-950:h- max-h-850:h-40 md:h-36" : "hidden"
//                   }`}
//                   >
//                     {(background && session) && (
//                       <Image
//                         className="h-full"
//                         src={background}
//                         fill
//                         alt="Background"
//                         style={{ objectFit: "cover" }}
//                       />
//                     )}
//                   </div>
//                   {/* max-w-[66.5rem] mx-auto px-10 pb-10 md:px-0 md:pb-0 */}
//                   <div className={`max-w-[66.5rem] mx-auto px-10 md:px-0 md:pb-0 ${
//                     session ? "pb-10" : "pb-56"
//                   }`}>
//                     <div className="relative rounded-[1.25rem] md:mt-0 md:rounded-none dark:bg-n-6 dark:border-n-5">
//                       {newChat ? (
//                         <NewChat />
//                       ) : (
//                         <div>
//                           <Head />
//                           <div className="">{children}</div>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               )
//             }
//             <Message
//               value={message}
//               onChange={(e: any) => setMessage(e.target.value)}
//               generationMessage={loading}
//               placeholder="Message ason"
//               onSubmit={handleSubmit}
//             />
//           </div>
//         </div>
//       </ShareChatContext.Provider>
//       <div
//         className={`fixed inset-0 z-40 bg-n-7/90 opacity-0 invisible transition-all ${
//           visible ? "" : "md:opacity-100 md:visible"
//         }`}
//         onClick={() => setVisible(true)}
//       ></div>
//     </>
//   );
// };

// export default Chat;






// Running 100000% code now:-
"use client";
import { createContext, useState, useEffect, useRef } from "react";
import Image from "@/components/Image";
import Message from "@/components/Message";
import ChatMessages from "@/components/Message/chat-messages";
import { useMediaQuery } from "react-responsive";
import Head from "./Head";
import NewChat from "./NewChat";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Loading from "../Loading";
import useFetchSingleData from "app/api/chat/fetchSingleGroq";
import {
  setMessages,
  addMessage,
  updateMessage,
  clearMessages,
} from "@/hooks/chat/controller";
import { toast } from "react-hot-toast";
import { useSession } from "next-auth/react";
import { RootReducerType, store } from "@/hooks/store";
import { getModelApiUrl } from "@/utils/getModelApiUrl";
import { fetchModels } from "@/hooks/chatModels/controller";


export const ShareChatContext = createContext<{
  shareVisible: boolean;
  handleClick: () => void;
} | null>(null);

interface ChatProps {
  newChat?: boolean;
  sessionId?: string;
  background?: string;
  generationMessage?: boolean;
  typeChat?: string;
  model?: string;
  children?: React.ReactNode;
  setShowPhotoGenerator?: (value: boolean) => void;
  anonymously?: string;
}

const Chat = ({
  newChat,
  background,
  generationMessage,
  typeChat,
  children,
  sessionId,
  model,
  setShowPhotoGenerator,
  anonymously,
}: ChatProps) => {
  const isTablet = useMediaQuery({
    query: "(max-width: 1179px)",
  });

  const router = useRouter();
  const dispatch = useDispatch();
  const [shareVisible, setShareVisible] = useState(false);
  const [visible, setVisible] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string>("");
  const user = useSelector((state: any) => state.user.data);
  const messages = useSelector((state: any) => state.messages.messages);
  const { chat, singleLoading, singleError, singleRefetch } =
    useFetchSingleData("groq", sessionId || "");
  const { data: session } = useSession();
  const { models } = useSelector((state: RootReducerType) => state?.chatModels);

  const handleClick = () => {
    setShareVisible(!shareVisible);
  };

  useEffect(() => {
    if (!models || models?.length === 0) {
      dispatch(fetchModels() as any);
    }
  }, [dispatch, models]);  

  useEffect(() => {
    if (sessionId && chat) {
      if (!chat.responses || chat?.responses?.length === 0) {
        router.push("/");
        dispatch(clearMessages());
        return;
      }
      dispatch(setMessages(chat?.responses ?? []));

      // setTimeout(() => {
      //   messagesEndRef.current?.scrollIntoView();
      // }, 0);
    }
  }, [sessionId, chat, dispatch, router]);

  useEffect(() => {
    if (singleError && !singleLoading) {
      singleRefetch();
      dispatch(clearMessages());
    }
  }, [singleError, dispatch, singleRefetch, singleLoading]);

  // Handle message submission
  const handleSubmit = async () => {
    if (!message.trim()) return;

    try {
      setLoading(true);
      dispatch(addMessage({ prompt: message }));
      setMessage("");

    const apiUrl = getModelApiUrl(anonymously!, model || '', user, models);

      const payload = user?.email
        ? {
            user: user?._id,
            prompt: message,
            ...(sessionId ? { sessionId: sessionId } : {}), // if available
          }
        : { prompt: message };

      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data?.success === false) {
        const errorMessage: string =
          typeof data?.message === "string" ? data.message : "Unknown error";
        // toast.error(errorMessage);
        dispatch(updateMessage({ err: errorMessage }));
      }

      if (data?.success === true) {
        if (user?._id && data?.data?.sessionId) {
          router.push(`/chat/${model}/${data?.data?.sessionId}`);
        }

        dispatch(
          updateMessage({
            reply: data?.data?.reply || "Sorry, I couldn’t understand.",
            search_results: data?.data?.search_results || [],
          })
        );
      }

      // setMessage("");
    } catch (error: any) {
      console.error("Error:", error);
      if (error) {
        toast.error(
          typeof error === "string"
            ? error
            : error?.message || "Something went wrong!"
        );
        dispatch(
          updateMessage({
            err:
              typeof error === "string"
                ? error
                : error?.message || "Unknown error",
          })
        );
        setMessage("");
      }
    } finally {
      setLoading(false);
    }
  };

//   const prevMessagesLength = useRef(messages.length);

// useEffect(() => {
//   if (
//     messages.length > prevMessagesLength.current &&
//     messagesEndRef.current
//   ) {
//     messagesEndRef.current.scrollIntoView({
//       behavior: "smooth",
//       block: "end",
//     });
//     prevMessagesLength.current = messages.length;
//   }
// }, [messages]);


useEffect(() => {
  const timeout = setTimeout(() => {
    if (messages.length > 0 && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        // behavior: "smooth",
        block: "end",
      });
    }
  }, 100); // small delay to allow DOM update

  return () => clearTimeout(timeout);
}, [messages]);

  return (
    <>
      <ShareChatContext.Provider value={{ shareVisible, handleClick }}>
        <div className="flex flex-col flex-1 max-h-full overflow-hidden relative">
          {singleError ? (
            <div className="flex items-center justify-center text-red-500 text-center">
              Something went wrong!
            </div>
          ) : messages?.length === 0 ? (
            // Center input box when no messages exist
            <div
              className={`${
                session ? "" : "mt-16"
              } absolute inset-0 flex flex-col flex-1 items-center justify-center z-40`}
            >
              <p className="text-3xl md:text-lg mb-5 font-semibold normal-case text-n-7 dark:text-n-2 relative -top-7">
              What can I do for you?
              </p>
              <div className="w-full max-w-4xl md:px-2 relative -top-7">
                <Message
                  value={message}
                  onChange={(e: any) => setMessage(e.target.value)}
                  generationMessage={loading}
                  placeholder="Message ason"
                  onSubmit={handleSubmit}
                  setShowPhotoGenerator={setShowPhotoGenerator}
                />
              </div>
            </div>
          ) : (
            // When messages exist, show chat messages & move input to the bottom
            <>
              <div
                className={`flex-1 overflow-y-auto pl-24 lg:!pl-0 ${
                  session ? "pt-9" : "pt-20"
                }`}
              >
               <ChatMessages messages={messages} isTyping={loading} />
                <div ref={messagesEndRef} />
              </div>

              {/* Sticky input at bottom when messages exist */}
              <div className={`sticky z-40 flex items-center justify-center w-full ${session ? "bottom-3" : "bottom-11 md:bottom-3"}`}>
                <div className="w-full max-w-4xl xl:!px-2">
                  <Message
                    value={message}
                    onChange={(e: any) => setMessage(e.target.value)}
                    generationMessage={loading}
                    placeholder="Message ason"
                    onSubmit={handleSubmit}
                    setShowPhotoGenerator={setShowPhotoGenerator}
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </ShareChatContext.Provider>
      <div
        className={`fixed inset-0 z-40 bg-n-7/90 opacity-0 invisible transition-all ${
          visible ? "" : "md:opacity-100 md:visible"
        }`}
        onClick={() => setVisible(true)}
      ></div>
    </>
  );
};

export default Chat;


































// "use client";
// import { createContext, useState, useEffect, useRef } from "react";
// import Image from "@/components/Image";
// import Message from "@/components/Message";
// import ChatMessages from "@/components/Message/chat-messages";
// import { useMediaQuery } from "react-responsive";
// import Head from "./Head";
// import NewChat from "./NewChat";
// import { useSelector, useDispatch } from "react-redux";
// import { useRouter } from "next/navigation";
// import Loading from "../Loading";
// import useFetchSingleData from "app/api/chat/fetchSingleGroq";
// import {
//   setMessages,
//   addMessage,
//   updateMessage,
//   clearMessages,
// } from "@/hooks/chat/controller";
// import { toast } from "react-hot-toast";
// import { useSession } from "next-auth/react";
// import { RootReducerType, store } from "@/hooks/store";
// import { getModelApiUrl } from "@/utils/getModelApiUrl";
// import { fetchModels } from "@/hooks/chatModels/controller";


// export const ShareChatContext = createContext<{
//   shareVisible: boolean;
//   handleClick: () => void;
// } | null>(null);

// interface ChatProps {
//   newChat?: boolean;
//   sessionId?: string;
//   background?: string;
//   generationMessage?: boolean;
//   typeChat?: string;
//   model?: string;
//   children?: React.ReactNode;
//   setShowPhotoGenerator?: (value: boolean) => void;
//   anonymously?: string;
// }

// const Chat = ({
//   newChat,
//   background,
//   generationMessage,
//   typeChat,
//   children,
//   sessionId,
//   model,
//   setShowPhotoGenerator,
//   anonymously,
// }: ChatProps) => {
//   const isTablet = useMediaQuery({
//     query: "(max-width: 1179px)",
//   });

//   const router = useRouter();
//   const dispatch = useDispatch();
//   const [shareVisible, setShareVisible] = useState(false);
//   const [visible, setVisible] = useState(true);
//   const messagesEndRef = useRef<HTMLDivElement | null>(null);
//   const chatContainerRef = useRef<HTMLDivElement>(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState<string>("");
//   const user = useSelector((state: any) => state.user.data);
//   const messages = useSelector((state: any) => state.messages.messages);
//   const { chat, singleLoading, singleError, singleRefetch } =
//     useFetchSingleData("groq", sessionId || "");
//   const { data: session } = useSession();
//   const { models } = useSelector((state: RootReducerType) => state?.chatModels);

//   const handleClick = () => {
//     setShareVisible(!shareVisible);
//   };

//   useEffect(() => {
//     if (!models || models?.length === 0) {
//       dispatch(fetchModels() as any);
//     }
//   }, [dispatch, models]);  

//   useEffect(() => {
//     if (sessionId && chat) {
//       if (!chat.responses || chat?.responses?.length === 0) {
//         router.push("/");
//         dispatch(clearMessages());
//         return;
//       }
//       dispatch(setMessages(chat?.responses ?? []));

//       setTimeout(() => {
//         messagesEndRef.current?.scrollIntoView();
//       }, 0);
//     }
//   }, [sessionId, chat, dispatch, router]);

//   useEffect(() => {
//     if (singleError && !singleLoading) {
//       singleRefetch();
//       dispatch(clearMessages());
//     }
//   }, [singleError, dispatch, singleRefetch, singleLoading]);

//   // Handle message submission
//   const handleSubmit = async () => {
//     if (!message.trim()) return;

//     try {
//       setLoading(true);
//       dispatch(addMessage({ prompt: message }));
//       setMessage("");

//     const apiUrl = getModelApiUrl(anonymously!, model || '', user, models);

//       const payload = user?.email
//         ? {
//             user: user?._id,
//             prompt: message,
//             ...(sessionId ? { sessionId: sessionId } : {}), // if available
//           }
//         : { prompt: message };

//       const res = await fetch(apiUrl, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await res.json();
//       if (data?.success === false) {
//         const errorMessage: string =
//           typeof data?.message === "string" ? data.message : "Unknown error";
//         toast.error(errorMessage);
//         dispatch(updateMessage({ err: errorMessage }));
//       }

//       if (data?.success === true) {
//         if (user?._id && data?.data?.sessionId) {
//           router.push(`/chat/${model}/${data?.data?.sessionId}`);
//         }
        
//         dispatch(
//           updateMessage({
//             reply: data?.data?.reply || "Sorry, I couldn’t understand.",
//             search_results: data?.data?.search_results || [],
//           })
//         );
//       }
//         // router.replace(`/chat/${model}/${data?.data?.sessionId}`);

//       // setMessage("");
//     } catch (error: any) {
//       console.error("Error:", error);
//       if (error) {
//         toast.error(
//           typeof error === "string"
//             ? error
//             : error?.message || "Something went wrong!"
//         );
//         dispatch(
//           updateMessage({
//             err:
//               typeof error === "string"
//                 ? error
//                 : error?.message || "Unknown error",
//           })
//         );
//         setMessage("");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (messages.length > 0 && messagesEndRef.current) {
//       messagesEndRef.current.scrollIntoView({
//         // behavior: "smooth",
//         block: "end",
//       });
//     }
//   }, [messages]);  

//   return (
//     <>
//       <ShareChatContext.Provider value={{ shareVisible, handleClick }}>
//         <div className="flex flex-col flex-1 max-h-full overflow-hidden relative">
//           {singleError ? (
//             <div className="flex items-center justify-center text-red-500 text-center">
//               Something went wrong!
//             </div>
//           ) : messages?.length === 0 ? (
//             // Center input box when no messages exist
//             <div
//               className={`${
//                 session ? "" : "mt-16"
//               } absolute inset-0 flex flex-col flex-1 items-center justify-center z-40`}
//             >
//               <p className="text-3xl md:text-lg mb-5 font-semibold normal-case text-n-7 dark:text-n-2 relative -top-7">
//               What can I do for you?
//               </p>
//               <div className="w-full max-w-4xl md:px-2 relative -top-7">
//                 <Message
//                   value={message}
//                   onChange={(e: any) => setMessage(e.target.value)}
//                   generationMessage={loading}
//                   placeholder="Message ason"
//                   onSubmit={handleSubmit}
//                   setShowPhotoGenerator={setShowPhotoGenerator}
//                 />
//               </div>
//             </div>
//           ) : (
//             // When messages exist, show chat messages & move input to the bottom
//             <>
//               <div
//                 className={`flex-1 overflow-y-auto pl-24 lg:!pl-0 ${
//                   session ? "pt-9" : "pt-20"
//                 }`}
//               >
//                 <ChatMessages messages={messages} isTyping={loading} />
//                {/* {!singleLoading && ( <ChatMessages messages={messages} isTyping={loading} />)} */}
//                 <div ref={messagesEndRef} />
//               </div>

//               {/* Sticky input at bottom when messages exist */}
//               <div className={`sticky z-40 flex items-center justify-center w-full ${session ? "bottom-3" : "bottom-11 md:bottom-3"}`}>
//                 <div className="w-full max-w-4xl xl:!px-2">
//                   <Message
//                     value={message}
//                     onChange={(e: any) => setMessage(e.target.value)}
//                     generationMessage={loading}
//                     placeholder="Message ason"
//                     onSubmit={handleSubmit}
//                     setShowPhotoGenerator={setShowPhotoGenerator}
//                   />
//                 </div>
//               </div>
//             </>
//           )}
//         </div>
//       </ShareChatContext.Provider>
//       <div
//         className={`fixed inset-0 z-40 bg-n-7/90 opacity-0 invisible transition-all ${
//           visible ? "" : "md:opacity-100 md:visible"
//         }`}
//         onClick={() => setVisible(true)}
//       ></div>
//     </>
//   );
// };

// export default Chat;






