// Just showing Chat for need:
// "use client";
// import { createContext, useState, useEffect } from "react";
// import Image from "@/components/Image";
// import Message from "@/components/Message";
// import ChatMessages from "@/components/Message/chat-messages";
// import { useMediaQuery } from "react-responsive";
// import Head from "./Head";
// import NewChat from "./NewChat";
// import { useSelector } from "react-redux";

// // export const ShareChatContext: any = createContext(false);

// export const ShareChatContext = createContext<{
//   shareVisible: boolean;
//   handleClick: () => void;
// } | null>(null);


// type ChatProps = {
//   newChat?: boolean;
//   background?: any;
//   generationMessage?: boolean;
//   typeChat?: string;
//   children?: React.ReactNode;
// };

// type Message = {
//   body: string;
//   timestamp: string;
//   role: "user" | "bot";
// };

// const Chat = ({
//   newChat,
//   background,
//   generationMessage,
//   typeChat,
//   children,
// }: ChatProps) => {
//   const isTablet = useMediaQuery({
//     query: "(max-width: 1179px)",
//   });

//   const [message, setMessage] = useState<string>("");
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [shareVisible, setShareVisible] = useState(false);
//   const [visible, setVisible] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const user = useSelector((state: any) => state.user.data);

//   const handleClick = () => {
//     setShareVisible(!shareVisible);
//   };


//   const handleSubmit = async () => {
//     if (!message.trim()) return;

//     try {
//       setLoading(true);
  
//       // Add the user message to the messages array
//       setMessages((prev) => [
//         ...prev,
//         { body: message, timestamp: new Date().toISOString(), role: "user" },
//       ]);
  
//       // Determine the API endpoint and payload based on user login status
//       const apiUrl = user.email
//         ? `${process.env.NEXT_PUBLIC_API_URL}/groq/get-response`
//         : `${process.env.NEXT_PUBLIC_API_URL}/groq/get-response-anonymously`;
  
//       const payload = user.email
//         ? {
//             user: user?._id,
//             prompt: message,
//           }
//         : {
//             prompt: message, // Only include prompt when not logged in
//           };
  
//       const res = await fetch(apiUrl, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });
  
//       if (!res.ok) {
//         throw new Error("Failed to fetch response");
//       }
  
//       const data = await res.json();
  
//       // Add the bot's response to the messages array
//       setMessages((prev) => [
//         ...prev,
//         {
//           body: user?.email
//             ? data?.data || "Sorry, I couldn’t understand that." // When user login
//             : data?.data?.reply || "Sorry, I couldn’t understand that.", // When user is not logged in
//           timestamp: new Date().toISOString(),
//           role: "bot",
//         },
//       ]);
  
//       // Clear the input field
//       setMessage("");
//     } catch (error) {
//       console.error("Error:", error);
//       setMessages((prev) => [
//         ...prev,
//         {
//           body: "An error occurred. Please try again.",
//           timestamp: new Date().toISOString(),
//           role: "bot",
//         },
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };  

//   return (
//     <>
//       <ShareChatContext.Provider value={{ shareVisible, handleClick }}>
//         <div className="flex">
//           <div
//             className={`relative flex flex-col flex-1 max-h-full overflow-hidden transition-[padding] ${
//               visible ? "pr-0 xl:pr-0" : ""
//             }`}
//           >
//             {messages?.length > 0 ? (
//               <div className="h-[calc(100vh-210px)] overflow-y-auto bg-white">
//                 <ChatMessages messages={messages} />
//               </div>
//             ) : (
//               <div className="grow relative flex items-center justify-center overflow-y-auto h-[calc(100vh-210px)] scroll-smooth scrollbar-none">
//                 <div className="absolute top-0 left-0 right-0 h-64 max-h-950:h-48 max-h-850:h-40 md:h-36 dark:bg-n-7">
//                   <Image
//                     className="h-full"
//                     src={background}
//                     fill
//                     alt=""
//                   />
                 
//                 </div>
//                 <div className="max-w-[66.5rem] mx-auto px-10 pb-10 md:px-0 md:pb-0">
//                   <div className="relative rounded-[1.25rem] md:mt-0 md:rounded-none dark:bg-n-6 dark:border-n-5">
//                     {newChat ? (
//                       <NewChat />
//                     ) : (
//                       <div>
//                         <Head />
//                         <div className="">{children}</div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//                 <div>
//                 </div>
//               </div>
//             )}
//             <Message
//               value={message}
//               onChange={(e: any) => setMessage(e.target.value)}
//               generationMessage={loading}
//               placeholder="Ask anything"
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





// For chat History:
// "use client";
// import { createContext, useState, useEffect, useRef } from "react";
// import Image from "@/components/Image";
// import Message from "@/components/Message";
// import ChatMessages from "@/components/Message/chat-messages";
// import { useMediaQuery } from "react-responsive";
// import Head from "./Head";
// import NewChat from "./NewChat";
// import { useSelector } from "react-redux";
// import { useRouter } from "next/navigation";
// import Loading from "../Loading";
// import useFetchSingleData from "app/api/chat/fetchSingleGroq";

// export const ShareChatContext = createContext<{
//   shareVisible: boolean;
//   handleClick: () => void;
// } | null>(null);

// interface MessageType {
//   prompt?: string;
//   reply?: string;
// }

// interface ChatData {
//   _id: string;
//   sessionId: string;
//   responses: MessageType[];
//   createdAt: string;
//   __v: number;
// }

// interface User {
//   email?: string;
//   _id?: string;
// }

// interface ChatProps {
//   newChat?: boolean;
//   sessionId?: string;
//   background?: string;
//   generationMessage?: boolean;
//   typeChat?: string;
//   model?: string;
//   children?: React.ReactNode;
// }

// const Chat = ({ newChat, background, generationMessage, typeChat, children, sessionId, model }: ChatProps) => {
//   const isTablet = useMediaQuery({
//       query: "(max-width: 1179px)",
//   });

//   const router = useRouter();
//   const [shareVisible, setShareVisible] = useState(false);
//   const [visible, setVisible] = useState(true);
//   const messagesEndRef = useRef<HTMLDivElement | null>(null);
//   const [messages, setMessages] = useState<MessageType[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState<string>('');
//   const user = useSelector((state: any) => state.user.data);
//   const { chat, singleLoading, singleError, singleRefetch } = useFetchSingleData(model || '', sessionId || "");

//   const handleClick = () => {
//       setShareVisible(!shareVisible);
//   };

//   useEffect(() => {
//     if (sessionId && chat) {
//       setMessages(chat?.responses);
//     }
//   }, [sessionId, chat]);

//   // Handle message submission
//   const handleSubmit = async () => {
//     if (!message.trim()) return;

//     try {
//       setLoading(true);
//       setMessages((prev) => [
//         ...prev,
//         { prompt: message },
//       ]);

//       const apiUrl = user?.email
//         ? `${process.env.NEXT_PUBLIC_API_URL}/${model}/get-response`
//         : `${process.env.NEXT_PUBLIC_API_URL}/${model}/get-response-anonymously`;

//       const payload = user?.email
//         ? {
//           user: user?._id, prompt: message,
//           ...(sessionId ? { sessionId: sessionId } : {}), // Add sessionId if available
//         }
//         : { prompt: message };

//       const res = await fetch(apiUrl, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) {
//         throw new Error("Failed to fetch response");
//       }

//       const data = await res.json();
//       if(data?.success === true){
//         if (data?.data?.sessionId) {
//           await router.push(`/chat/${model}/${data?.data?.sessionId}`);
//         }

//         setMessages((prev) =>
//           prev.map((msg, index) =>
//             index === prev.length - 1
//               ? { ...msg, reply: data?.data?.reply || "Sorry, I couldn’t understand that." }
//               : msg
//           )
//         );
//       }

//       setMessage("");
//     } catch (error) {
//       console.error("Error:", error);
//       setMessages((prev) =>
//         prev.map((msg, index) =>
//           index === prev.length - 1
//             ? { ...msg, err: "An error occurred. Please try again." }
//             : msg
//         )
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (messagesEndRef.current) {
//       messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
//     }
//   }, [messages]);  

//   return (
//     <>
//       <ShareChatContext.Provider value={{ shareVisible, handleClick }}>
//         <div className="flex">
//           <div
//             className={`relative flex flex-col flex-1 max-h-full overflow-hidden transition-[padding] ${
//               visible ? "pr-0 xl:pr-0" : ""
//             }`}
//           >
//             {
//             // singleLoading ? (
//             //   <Loading />
//             // ) : 
//             singleError ? (
//               <div className="text-red-500 text-center">
//                 Something went wrong!
//               </div>
//             ) : messages?.length > 0 ? (
//               <div className="h-[calc(100vh-210px)] overflow-y-auto bg-white">
//                 <ChatMessages messages={messages} />
//                 <div ref={messagesEndRef} />
//               </div>
//             ) : (
//               <div className="grow relative flex items-center justify-center overflow-y-auto h-[calc(100vh-210px)] scroll-smooth scrollbar-none">
//                 <div className="absolute top-0 left-0 right-0 h-64 max-h-950:h-48 max-h-850:h-40 md:h-36 dark:bg-n-7">
//                 {background && (
//                     <Image
//                       className="h-full"
//                       src={background}
//                       fill
//                       alt="Background"
//                     />
//                   )}
//                 </div>
//                 <div className="max-w-[66.5rem] mx-auto px-10 pb-10 md:px-0 md:pb-0">
//                   <div className="relative rounded-[1.25rem] md:mt-0 md:rounded-none dark:bg-n-6 dark:border-n-5">
//                     {newChat ? (
//                       <NewChat />
//                     ) : (
//                       <div>
//                         <Head />
//                         <div className="">{children}</div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             )}
//             <Message
//               value={message}
//               onChange={(e: any) => setMessage(e.target.value)}
//               generationMessage={loading}
//               placeholder="Ask anything"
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



// pages/chat/[id].tsx
// import Layout from "@/components/Layout";
// import Chat from "@/components/Chat";

// const GroqSinglePage = () => {
//   const params = useParams();
//   const sessionId = params.id as string;

//   return (
//     <Layout>
//       <Chat
//         sessionId={sessionId}
//         newChat={false}
//       />
//     </Layout>
//   );
// };

// export default GroqSinglePage;



// useFetchSingleGroq(app/api/chat):-
// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";

// type LlamaAiItem = {
//   _id: string;
//   prompt: string;
//   response: string;
//   done: boolean;
// };

// interface SessionData {
//   _id: string;
//   user: string;
//   sessionId: string;
//   responses: LlamaAiItem[];
// }

// // Define the API response that wraps the data inside "data"
// interface ApiResponse<T> {
//   data: T;
// }

// const fetchSingleGroq = async (historyId: string): Promise<SessionData> => {
//     console.log()
//   const response = await axios.get<ApiResponse<SessionData>>(
//     `${process.env.NEXT_PUBLIC_API_URL}/groq/get-response-by-sessionid/${historyId}`
//   );
//   return response?.data?.data; // Access the nested data
// };

// const useFetchSingleGroq = (historyId: string) => {
//   // console.log(historyId)
//   const {
//     data: chat,
//     isLoading: singleGroqLoading,
//     error: singleGroqError,
//     refetch:singleGroqRefetch,
//   } = useQuery({
//     queryKey: ["singleGroqSession", historyId],
//     queryFn: () => fetchSingleGroq(historyId),
//     enabled: !!historyId,
//   });

//   return { chat, singleGroqLoading, singleGroqError, singleGroqRefetch };
// };

// export default useFetchSingleGroq;



// app/api/chat
// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";

// // Define types for the responses
// type GroqAiItem = {
//   _id: string;
//   prompt: string;
//   reply: string;
// };

// type GroqAiSession = {
//   _id: string;
//   user?: string;
//   sessionId?: string;
//   createdAt: string;
//   responses: GroqAiItem[];
// };

// type ApiResponse = {
//   success: boolean;
//   data: {
//     llamaAiSessions: GroqAiSession[];
//   };
// };

// const useFetchResponses = (userId: string | null) => {
//   const fetchResponses = async (): Promise<ApiResponse> => {
//     const response = await axios.get<ApiResponse>(
//       `${process.env.NEXT_PUBLIC_API_URL}/groq/get-response-from-db/${userId}`
//     );
//     // console.log(response.data)
//     return response.data;
//   };

//   const { data, isLoading, error, refetch } = useQuery<ApiResponse, Error>({
//     queryKey: ["groqResponses", userId],
//     queryFn: fetchResponses,
//     enabled: !!userId,
//   });

//   return {
//     data: data?.data?.llamaAiSessions || [],
//     isLoading,
//     error,
//     refetch,
//   };
// };

// export default useFetchResponses;



// components/LeftSidebar
// import { useSession } from "next-auth/react";
// import { usePathname } from "next/navigation";
// import { useState, useEffect, useCallback } from "react";
// import {
//   BsLayoutSidebarInset,
//   BsLayoutSidebarInsetReverse,
// } from "react-icons/bs";
// import VideoCard from "../Card/VideoCard";
// import { useSelector } from "react-redux";
// import { useQuery } from "@tanstack/react-query";
// import fetchChatHistory from "app/api/chat/fetchChatHistory";
// import { useRouter } from "next/navigation";

// type LeftSidebarProps = {
//   onClick: () => void;
//   visible: boolean;
// };

// const LeftSidebar = ({ onClick, visible }: LeftSidebarProps) => {
//   // const [activeId, setActiveId] = useState<string>("");
//   const { data: session } = useSession();
//   const pathname = usePathname();
//   const chatSessionId = pathname?.replace("/chat/", "");
//   const user = useSelector((state: any) => state.user.data);
//   const router = useRouter();
//   const userId = user?._id || null;
//   const { data: groqAiSessions, isLoading, error, refetch } = fetchChatHistory(userId);

//   const sortedChats = groqAiSessions
//     ? [...groqAiSessions].sort(
//         (a, b) => new Date(b?.createdAt).getTime() - new Date(a?.createdAt).getTime())
//     : [];

//     useEffect(() => {
//       refetch();
//     }, [refetch]);

//   const submitForm = useCallback((sessionId: string) => {
//     router.push(`/chat/${sessionId}`);
//   }, [router]);

//   const rightSideItem = pathname.includes("/video") ? (
//     <VideoCard />
//   ) : (
//     <div className="flex flex-col gap-2 relative">
//       {error && (<div className="flex items-center bg-red-100 text-red-700 p-4 rounded">
//       <p className="flex-1">Error: {error?.message || "chat history unexpected error."}</p>
//     </div>)}
//       {isLoading
//         ? [1, 2, 3, 4, 5, 6].map((e) => {
//             return (
//               <div
//                 key={e}
//                 className="flex flex-col bg-white dark:bg-n-5 hover:dark:bg-n-6 my-1 px-4 py-3 rounded-xl animate-pulse cursor-pointer shadow"
//               >
//                 <div className="flex-1 overflow-hidden">
//                   <div className="h-3 rounded-xl w-[30%] bg-slate-50 flex justify-center" />
//                 </div>
//               </div>
//             );
//           })
//         : sortedChats.map((chat, key) => (
//             <div key={key}>
//               <div
//                 onClick={() => chat?.sessionId && submitForm(chat?.sessionId)}
//                 className={`flex flex-col bg-white hover:dark:bg-n-6 p-2 rounded-xl cursor-pointer shadow mb-1 ${
//                   chat?.sessionId === chatSessionId
//                     ? "bg-[#F2F2F2] dark:bg-n-5 border shadow"
//                     : ""
//                 }`}
//               >
//                 <h6 className="text-base font-medium flex-1 overflow-hidden pl-2 line-clamp-1">
//                     {chat?.responses[0]?.prompt}
//                 </h6>
//               </div>
//             </div>
//           ))}
//     </div>
//   );

//   return (
//     <>
//       <div
//         className={`fixed top-0 left-0 bottom-0 flex flex-col pt-6 transition-[width] overflow-hidden 2xl:z-20 2xl:transition-all md:top-16 md:pt-10 md:bg-n-1 dark:md:bg-n-6 dark:md:shadow-[inset_-0.0625rem_0_0_0_#393E44] ${
//           visible
//             ? "w-72 2xl:shadow-2 2xl:bg-n-1 md:w-[19rem] md:translate-x-0 dark:2xl:bg-n-7"
//             : "w-0 md:w-[19rem] md:-translate-x-full"
//         }`}
//         style={{ background: "#f0f3f8" }}
//       >
//         <div
//           className="px-4 overflow-y-auto  w-72 scroll-smooth scrollbar-none"
//           style={{ justifyContent: "center" }}
//         >
//           {session ? (
//             <div className="flex flex-col gap-4 h-[calc(100vh-100px)] overflow-y-auto scroll-smooth scrollbar-none">
//               {[1, 2, 3, 4, 5].map((e, key) => {
//                 return rightSideItem;
//               })}
//             </div>
//           ) : null}
//         </div>
//       </div>
//       {session && (
//         <button
//           className="sm:hidden md:hidden fixed bottom-[20px] left-[20px] z-50 w-8 h-8 "
//           onClick={onClick}
//         >
//           {!visible ? (
//             <BsLayoutSidebarInset className="w-8 h-8 z-50 m-auto " />
//           ) : (
//             <BsLayoutSidebarInsetReverse className="w-8 h-8 z-50 m-auto " />
//           )}
//         </button>
//       )}
//     </>
//   );
// };

// export default LeftSidebar;








/* Global state handle by chat history */

// "use client";
// import { createContext, useState, useEffect, useRef } from "react";
// import Image from "@/components/Image";
// import Message from "@/components/Message";
// import ChatMessages from "@/components/Message/chat-messages";
// import { useMediaQuery } from "react-responsive";
// import Head from "./Head";
// import NewChat from "./NewChat";
// import { useSelector, useDispatch  } from "react-redux";
// import { useRouter } from "next/navigation";
// import Loading from "../Loading";
// import useFetchSingleData from "app/api/chat/fetchSingleGroq";
// import { setMessages, addMessage, updateLastMessage, clearMessages } from "@/hooks/chat/controller"


// export const ShareChatContext = createContext<{
//   shareVisible: boolean;
//   handleClick: () => void;
// } | null>(null);

// interface MessageType {
//   prompt?: string;
//   reply?: string;
// }

// interface ChatData {
//   _id: string;
//   sessionId: string;
//   responses: MessageType[];
//   createdAt: string;
//   __v: number;
// }

// interface User {
//   email?: string;
//   _id?: string;
// }

// interface ChatProps {
//   newChat?: boolean;
//   sessionId?: string;
//   background?: string;
//   generationMessage?: boolean;
//   typeChat?: string;
//   model?: string;
//   children?: React.ReactNode;
// }

// const Chat = ({ newChat, background, generationMessage, typeChat, children, sessionId, model }: ChatProps) => {
//   const isTablet = useMediaQuery({
//       query: "(max-width: 1179px)",
//   });

//   const router = useRouter();
//   const dispatch = useDispatch();
//   const [shareVisible, setShareVisible] = useState(false);
//   const [visible, setVisible] = useState(true);
//   const messagesEndRef = useRef<HTMLDivElement | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState<string>('');
//   const user = useSelector((state: any) => state.user.data);
//   const messages = useSelector((state: any) => state.messages.messages);
//   const { chat, singleLoading, singleError, singleRefetch } = useFetchSingleData(model || '', sessionId || "");

//   const handleClick = () => {
//       setShareVisible(!shareVisible);
//   };

//   useEffect(() => {
//     if (sessionId && chat) {
//       dispatch(setMessages(chat.responses));
//     }
//   }, [sessionId, chat, dispatch]);

//   // Handle message submission
//   const handleSubmit = async () => {
//     if (!message.trim()) return;

//     try {
//       setLoading(true);
//       dispatch(addMessage({ prompt: message }));

//       const apiUrl = user?.email
//         ? `${process.env.NEXT_PUBLIC_API_URL}/${model}/get-response`
//         : `${process.env.NEXT_PUBLIC_API_URL}/${model}/get-response-anonymously`;

//       const payload = user?.email
//         ? {
//           user: user?._id, prompt: message,
//           ...(sessionId ? { sessionId: sessionId } : {}), // Add sessionId if available
//         }
//         : { prompt: message };

//       const res = await fetch(apiUrl, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) {
//         throw new Error("Failed to fetch response");
//       }

//       const data = await res.json();
//       if(data?.success === true){
//         if (data?.data?.sessionId) {
//           await router.push(`/chat/${model}/${data?.data?.sessionId}`);
//         }

//         dispatch(updateLastMessage({ reply: data?.data?.reply || "Sorry, I couldn’t understand that." }));
//       }

//       setMessage("");
//     } catch (error) {
//       console.error("Error:", error);
//       dispatch(updateLastMessage({ err: "An error occurred. Please try again." }));
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (messagesEndRef.current) {
//       messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
//     }
//   }, [messages]);  

//   console.log(messages)

//   return (
//     <>
//       <ShareChatContext.Provider value={{ shareVisible, handleClick }}>
//         <div className="flex">
//           <div
//             className={`relative flex flex-col flex-1 max-h-full overflow-hidden transition-[padding] ${
//               visible ? "pr-0 xl:pr-0" : ""
//             }`}
//           >
//             {
//             // singleLoading ? (
//             //   <Loading />
//             // ) : 
//             singleError ? (
//               <div className="text-red-500 text-center">
//                 Something went wrong!
//               </div>
//             ) : messages?.length > 0 ? (
//               <div className="h-[calc(100vh-210px)] overflow-y-auto bg-white">
//                 <ChatMessages messages={messages} />
//                 <div ref={messagesEndRef} />
//               </div>
//             ) : (
//               <div className="grow relative flex items-center justify-center overflow-y-auto h-[calc(100vh-210px)] scroll-smooth scrollbar-none">
//                 <div className="absolute top-0 left-0 right-0 h-64 max-h-950:h-48 max-h-850:h-40 md:h-36 dark:bg-n-7">
//                 {background && (
//                     <Image
//                       className="h-full"
//                       src={background}
//                       fill
//                       alt="Background"
//                     />
//                   )}
//                 </div>
//                 <div className="max-w-[66.5rem] mx-auto px-10 pb-10 md:px-0 md:pb-0">
//                   <div className="relative rounded-[1.25rem] md:mt-0 md:rounded-none dark:bg-n-6 dark:border-n-5">
//                     {newChat ? (
//                       <NewChat />
//                     ) : (
//                       <div>
//                         <Head />
//                         <div className="">{children}</div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             )}
//             <Message
//               value={message}
//               onChange={(e: any) => setMessage(e.target.value)}
//               generationMessage={loading}
//               placeholder="Ask anything"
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


// type.ts:
// export type MessageType = {
//   prompt?: string;
//   reply?: string;
//   err?: string;
// }

// export type MessagesState = {
//   messages: MessageType[];
// }

// controller.ts
// import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// import { MessageType, MessagesState } from "./type";

// export const messagesInitialState: MessagesState = {
//   messages: [],
// };

// const messagesController = createSlice({
//   name: "messages",
//   initialState: messagesInitialState,
//   reducers: {
//     setMessages: (state, action: PayloadAction<MessageType[]>) => {
//       state.messages = action.payload;
//     },
//     addMessage: (state, action: PayloadAction<MessageType>) => {
//       state.messages.push(action.payload);
//     },
//     updateLastMessage: (state, action: PayloadAction<{ reply?: string; err?: string }>) => {
//       if (state.messages.length > 0) {
//         const lastIndex = state.messages.length - 1;
//         state.messages[lastIndex] = { ...state.messages[lastIndex], ...action.payload };
//       }
//     },
//     clearMessages: (state) => {
//       state.messages = [];
//     },
//   },
// });

// export const { setMessages, addMessage, updateLastMessage, clearMessages } = messagesController.actions;
// export default messagesController.reducer;





// When chat need for any new AI come that time structure:
// "use client";

// import { createContext, useState, useEffect, useRef } from "react";
// import Image from "@/components/Image";
// import Message from "@/components/Message";
// import { useSession } from "next-auth/react";
// import Head from "@/components/Chat/Head";
// import NewChat from "@/components/Chat/NewChat";


// export const ShareChatContext = createContext<{
//     shareVisible: boolean;
//     handleClick: () => void;
//   } | null>(null);


// const images = [
//     {
//         id: "0",
//         image: "/images/image-1.jpg",
//     },
//     {
//         id: "1",
//         image: "/images/image-2.jpg",
//     },
//     {
//         id: "2",
//         image: "/images/image-3.jpg",
//     },
//     {
//         id: "3",
//         image: "/images/image-4.jpg",
//     },
// ];

// type Message = {
//        body: string;
//        timestamp: string;
//        role: "user" | "bot";
//      };


// interface ChatProps {
//     newChat?: boolean;
//     background?: string;
//     model?: string;
//     children?: React.ReactNode;
//     // sessionId?: string;
//     // generationMessage?: boolean;
//     // typeChat?: string;
//   }

// const PhotoGeneratorPage = ({
//     newChat,
//     background,
//     model,
//     children,
//     // generationMessage,
//     // typeChat,
//     // sessionId,
//   }: ChatProps) => {

//     const [message, setMessage] = useState<string>("");
//     const [messages, setMessages] = useState<Message[]>([]);
//     const [shareVisible, setShareVisible] = useState(false);
//     const [visible, setVisible] = useState(true);
//     const { data: session } = useSession();

//     const handleClick = () => {
//         setShareVisible(!shareVisible);
//       };

//       const handleSubmit = async () => {
//         if (!message.trim()) return;
//       }



//     return (
//         <>
//       <ShareChatContext.Provider value={{ shareVisible, handleClick }}>
//         <div className="flex">
//           <div
//             className={`overflow-y-auto relative flex flex-col flex-1 max-h-full overflow-hidden transition-[padding] ${
//               visible ? "pr-0 xl:pr-0" : ""
//             }`}
//           >
//             {
//               messages?.length === 0 ? (
//                 // h-[calc(100vh-175px)]
//                 <div
//                   className={`h-[calc(100vh-160px)] pl-24 overflow-y-auto bg-n-1 ${
//                     session ? "pt-9" : "pt-20"
//                   }`}
//                 >
//                   {/* Images */}
//                   <div>
//                   "Rana"
//                   </div>
//                 </div>
//               ) : (
//                 // h-[calc(100vh-210px)]
//                 <div className="grow relative flex items-center justify-center overflow-y-auto h-[calc(100vh-160px)] scroll-smooth scrollbar-none">
//                   <div 
//                   // className="absolute top-0 left-0 right-0 h-64 max-h-950:h- max-h-850:h-40 md:h-36 "
//                   className={`absolute top-0 left-0 right-0 dark:bg-n-7 ${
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
//               generationMessage={false}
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
//     );
// };

// export default PhotoGeneratorPage;




// When chat-message need:-
// import { useState } from "react";
// import Image from "@/components/Image";
// import Icon from "@/components/Icon";

// type PhotoGeneratorProps = {
//   content?: string;
//   images?: any;
//   image?: any;
// };

// const PhotoGenerator = ({ content, images, image }: PhotoGeneratorProps) => {
//   const [activeId, setActiveId] = useState<string>("0");
//   const [loading, setLoading] = useState(true);

//   return (
//     <div className="max-w-[66.5rem] flex flex-col space-y-4 p-4 mx-auto px-10 md:px-5 mb-14">
//       <div>
//         <div className="flex justify-end max-w-[90%] sm:max-w-[100%] my-2">
//           <p className="w-fit text-sm md:text-base bg-n-2 text-gray-800 px-4 py-2 rounded-2xl">
//             Hello Bangladesh
//           </p>
//         </div>
//         {/* {index === messages?.length - 1 && isTyping && (<TypingIndicator />)} */}

//         {loading && (
//           <div className="absolute inset-0 flex items-center justify-center">
//             <div className="w-10 h-10 border-4 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
//           </div>
//         )}

//         {image && (
//           <div className="max-w-[45%] sm:max-w-[100%] rounded-2xl py-3">
//             <div className="flex-row justify-start pb-2">
//               {image && (
//                 <div className="mt-6 first:mt-0">
//                   <Image
//                     className={`w-full h-full object-cover rounded-3xl transition-opacity duration-500 ${
//                       loading ? "opacity-0 animate-pulse" : "opacity-100"
//                     }`}
//                     onLoad={() => setLoading(false)}
//                     src={image.src}
//                     width="100"
//                     height="100"
//                     alt=""
//                   />
//                 </div>
//               )}
//               {/* {message?.err && (
//                   <div className="text-red-500 normal-case text-sm">
//                     {message?.err}
//                   </div>
//                 )} */}
//             </div>

//             {/* <Head text={message?.reply || ""} /> */}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default PhotoGenerator;


const MainChat = () => {

  return (
   <div>Joy</div>
  );
};

export default MainChat;








