// Final Final Final no delete ever:-
// "use client";
// import { createContext, useState, useEffect, useRef } from "react";
// import Image from "@/components/Image";
// import Message from "@/components/Message";
// import { useSession } from "next-auth/react";
// import Head from "@/components/Chat/Head";
// import NewChat from "@/components/Chat/NewChat";
// import PhotoGenerator from "@/components/PhotoGenerator";
// import { toast } from "react-hot-toast";
// import { useSelector, useDispatch } from "react-redux";

// export const ShareChatContext = createContext<{
//   shareVisible: boolean;
//   handleClick: () => void;
// } | null>(null);

// type Message = {
//   prompt?: string;
//   err?: string;
//   timestamp: string;
//   role: "user" | "bot";
// };

// interface ChatProps {
//   newChat?: boolean;
//   background?: string;
//   model?: string;
//   children?: React.ReactNode;
// }

// const PhotoGeneratorPage = ({
//   newChat,
//   background,
//   model,
//   children,
// }: ChatProps) => {
//   const [message, setMessage] = useState<string>("");
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [shareVisible, setShareVisible] = useState(false);
//   const [visible, setVisible] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const { data: session } = useSession();
//   const user = useSelector((state: any) => state.user.data);
//   const messagesEndRef = useRef<HTMLDivElement | null>(null);

//   const handleClick = () => {
//     setShareVisible(!shareVisible);
//   };

//   const handleSubmit = async () => {
//     if (!message.trim()) return;

//     // Check if user is subscribed
//   // if (!user?.isSubscribed) {
//   //   toast.error("You must subscribe to chat with AI.");
//   //   return;
//   // }

//     try {
//       setLoading(true);
//       setMessages((prev) => [
//         ...prev,
//         { prompt: message, timestamp: new Date().toISOString(), role: "user" },
//       ]);
//       setMessage("");

//       // const baseUrl = "https://www.asonprivate.com/api/v1";
//       const baseUrl = process.env.NEXT_PUBLIC_API_URL;
//       const apiUrl = `${baseUrl}/img-generation/create-img`;

//       const payload = {
//         user: user?._id || "anonymous",
//         prompt: message,
//       };

//       const res = await fetch(apiUrl, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await res.json();

//       console.log(data);

//       if (data?.success === false) {
//         const errorMessage: string =
//           typeof data?.message === "string" ? data.message : "Unknown error";
//         toast.error(errorMessage);
//         setMessages((prev) => [
//           ...prev,
//           { err: errorMessage, timestamp: new Date().toISOString(), role: "bot" },
//         ]);
//       }

//       if (data?.success === true) {
//         // setGeneratedImage(data.data.data[0].url);
//         setMessages((prev) => [
//           ...prev,
//           { prompt: data.data.data[0].url, timestamp: new Date().toISOString(), role: "bot" },
//         ]);
//       }
//     } catch (error: any) {
//       console.error("Error:", error);
//       toast.error(typeof error === "string" ? error : error?.message || "Something went wrong!");
//       setMessages((prev) => [
//         ...prev,
//         { err: "Something went wrong!", timestamp: new Date().toISOString(), role: "bot" },
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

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
//             {messages?.length > 0 ? (
//               <div
//                 className={`h-[calc(100vh-160px)] pl-24 overflow-y-auto ${
//                   session ? "pt-9" : "pt-20"
//                 }`}
//               >
//                 <PhotoGenerator
//                 messages={messages}
//                 isGenerating={loading}
//                 />
//                 <div ref={messagesEndRef} />
//               </div>
//             ) : (
//               <div className="grow relative flex items-center justify-center overflow-y-auto h-[calc(100vh-160px)] scroll-smooth scrollbar-none">
//                 <div
//                   className={`absolute top-0 left-0 right-0 ${
//                     session ? "h-64 max-h-950:h- max-h-850:h-40 md:h-36" : "hidden"
//                   }`}
//                 >
//                   {background && session && (
//                     <Image
//                       className="h-full"
//                       src={background}
//                       fill
//                       alt="Background"
//                       style={{ objectFit: "cover" }}
//                     />
//                   )}
//                 </div>
//                 <div
//                   className={`max-w-[66.5rem] mx-auto px-10 md:px-0 md:pb-0 ${
//                     session ? "pb-10" : "pb-56"
//                   }`}
//                 >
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

// export default PhotoGeneratorPage;





"use client";
import { useState, useEffect, useRef } from "react";
import Image from "@/components/Image";
import Message from "@/components/Message";
import { useSession } from "next-auth/react";
import Head from "@/components/Chat/Head";
import NewChat from "@/components/Chat/NewChat";
import PhotoGenerator from "@/components/PhotoGenerator";
import { toast } from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { RootReducerType, store } from "@/hooks/store";

type Message = {
  prompt?: string;
  err?: string;
  timestamp: string;
  role: "user" | "bot";
};

interface ChatProps {
  newChat?: boolean;
  background?: string;
  model?: string;
  children?: React.ReactNode;
  setShowPhotoGenerator?: (value: boolean) => void;
}

const PhotoGeneratorPage = ({
  newChat,
  background,
  model,
  children,
  setShowPhotoGenerator,
}: ChatProps) => {
  const [message, setMessage] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [visible, setVisible] = useState(true);
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();
  const user = useSelector((state: any) => state.user.data);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const handleSubmit = async () => {
    if (!message.trim()) return;

    try {
      setLoading(true);
      setMessages((prev) => [
        ...prev,
        { prompt: message, timestamp: new Date().toISOString(), role: "user" },
      ]);
      setMessage("");

      // const baseUrl = "https://www.asonprivate.com/api/v1";
      const baseUrl = process.env.NEXT_PUBLIC_API_URL;
      const apiUrl = `${baseUrl}/img-generation/create-img`;

      const payload = {
        user: user?._id || "anonymous",
        prompt: message,
      };

      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data?.success === false) {
        const errorMessage: string =
          typeof data?.message === "string" ? data.message : "Unknown error";
        toast.error(errorMessage);
        setMessages((prev) => [
          ...prev,
          {
            err: errorMessage,
            timestamp: new Date().toISOString(),
            role: "bot",
          },
        ]);
      }

      if (data?.success === true) {
        setMessages((prev) => [
          ...prev,
          {
            prompt: data.data.data[0].url,
            timestamp: new Date().toISOString(),
            role: "bot",
          },
        ]);
      }
    } catch (error: any) {
      console.error("Error:", error);
      toast.error(
        typeof error === "string"
          ? error
          : error?.message || "Something went wrong!"
      );
      setMessages((prev) => [
        ...prev,
        {
          err: "Something went wrong!",
          timestamp: new Date().toISOString(),
          role: "bot",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        // behavior: "smooth",
        block: "start",
      });
    }
  }, [messages]);

  return (
    <>
        <div className="flex flex-col flex-1 max-h-full overflow-hidden relative">
          {messages?.length === 0 ? (
            // Center input box when no messages exist
            <div className={`${session? "" : "mt-16"} absolute inset-0 flex flex-col flex-1 items-center justify-center z-40`}>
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
                className={`flex-1 overflow-y-auto pl-24 md:!pl-0 ${
                  session ? "pt-9" : "pt-20"
                }`}
              >
                <PhotoGenerator messages={messages} isGenerating={loading} />
                <div ref={messagesEndRef} />
              </div>

              {/* Sticky input at bottom when messages exist */}
              <div className="sticky bottom-3 z-50 flex items-center justify-center w-full">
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
    </>
  );
};

export default PhotoGeneratorPage;






// structure:-
// "use client";

// import Layout from "@/components/Layout";
// import Chat from "@/components/Chat";
// import Question from "@/components/Question";
// import Answer from "@/components/Answer";
// import PhotoGenerator from "@/components/PhotoGenerator";

// import { createContext, useState, useEffect, useRef } from "react";
// import Image from "@/components/Image";
// import Message from "@/components/Message";
// import { useSession } from "next-auth/react";
// import Head from "@/components/Chat/Head";
// import NewChat from "@/components/Chat/NewChat";
// import PhotoEditor from "@/components/PhotoEditor";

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
//                     <PhotoGenerator
//                         image={{
//                             src: "/images/image-4.jpg",
//                             width: 364,
//                             height: 360,
//                         }}
//                      />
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

// previous:-
// "use client";

// import Layout from "@/components/Layout";
// import Chat from "@/components/Chat";
// import Question from "@/components/Question";
// import Answer from "@/components/Answer";
// import PhotoGenerator from "@/components/PhotoGenerator";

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

// interface ChatProps {
//     newChat?: boolean;
//     background?: string;
//     model?: string;
//     // sessionId?: string;
//     // generationMessage?: boolean;
//     // typeChat?: string;
//     // children?: React.ReactNode;
//   }

// const PhotoGeneratorPage = ({
//     newChat,
//     background,
//     model,
//     // generationMessage,
//     // typeChat,
//     // children,
//     // sessionId,
//   }: ChatProps) => {
//     return (
//         <Layout>
//             <Chat background="/images/bg-3.jpg" typeChat="photo-generator">
//                 <Question content="3D Hi Fi Retro Futuristic Character, Blender, Dribbble, Behance, --ar 1:1 --q 2 --s 750" />
//                 <Answer
//                     content="Boom! Your image is generated with Midjourney with prompt:"
//                     message="Generating images for you…"
//                 >
//                     <PhotoGenerator
//                         content="3D Hi Fi Retro Futuristic Character, Blender, Dribbble, Behance, --ar 1:1 --q 2 --s 750"
//                         images={images}
//                     />
//                 </Answer>
//                 <Answer
//                     content="Boom! Your image is generated with Midjourney with prompt:"
//                     message="Generating images for you…"
//                 >
//                     <PhotoGenerator content="New variations" images={images} />
//                 </Answer>
//                 <Answer
//                     content="3D Hi Fi Retro Futuristic Character, Blender, Dribbble, Behance, --ar 1:1 --q 2 --s 75"
//                     message="Generating image for you…"
//                 >
//                     <PhotoGenerator
//                         content="Upscaled"
//                         image={{
//                             src: "/images/image-1.jpg",
//                             width: 864,
//                             height: 760,
//                         }}
//                     />
//                 </Answer>
//             </Chat>
//         </Layout>
//     );
// };

// export default PhotoGeneratorPage;
