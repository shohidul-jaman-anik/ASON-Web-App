// Just showing Chat
"use client";
import { createContext, useState, useEffect } from "react";
import Image from "@/components/Image";
import Message from "@/components/Message";
import ChatMessages from "@/components/Message/chat-messages";
import { useMediaQuery } from "react-responsive";
import Head from "../Head";
import NewChat from "../NewChat";
import { useSelector } from "react-redux";

export const ShareChatContext = createContext<{
  shareVisible: boolean;
  handleClick: () => void;
} | null>(null);


interface MessageType {
    prompt?: string;
    reply?: string;
}

interface ChatData {
    _id: string;
    sessionId: string;
    responses: MessageType[];
    createdAt: string;
    __v: number;
  }

type ChatProps = {
  newChat?: boolean;
  background?: any;
  generationMessage?: boolean;
  typeChat?: string;
  children?: React.ReactNode;
};

const SecondAi = ({
  newChat,
  background,
  generationMessage,
  typeChat,
  children,
}: ChatProps) => {
  const isTablet = useMediaQuery({
    query: "(max-width: 1179px)",
  });

  const [message, setMessage] = useState<string>("");
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [shareVisible, setShareVisible] = useState(false);
  const [visible, setVisible] = useState(true);
  const [loading, setLoading] = useState(false);
  const user = useSelector((state: any) => state.user.data);

  const handleClick = () => {
    setShareVisible(!shareVisible);
  };

const handleSubmit = async () => {
    if (!message.trim()) return;

    try {
      setLoading(true);
      setMessages((prev) => [
        ...prev,
        { prompt: message },
      ]);

      const apiUrl = user?.email
        ? `${process.env.NEXT_PUBLIC_API_URL}/groq/get-response`
        : `${process.env.NEXT_PUBLIC_API_URL}/groq/get-response-anonymously`;

      const payload = user?.email
        ? {
          user: user?._id, prompt: message
        }
        : { prompt: message };

      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Failed to fetch response");
      }

      const data = await res.json();
      if(data?.success === true){
        setMessages((prev) =>
          prev.map((msg, index) =>
            index === prev.length - 1
              ? { ...msg, reply: data?.data?.reply || "Sorry, I couldn’t understand that." }
              : msg
          )
        );
      }

      setMessage("");
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ShareChatContext.Provider value={{ shareVisible, handleClick }}>
        <div className="flex">
          <div
            className={`relative flex flex-col flex-1 max-h-full overflow-hidden transition-[padding] ${
              visible ? "pr-0 xl:pr-0" : ""
            }`}
          >
            {messages?.length > 0 ? (
              <div className="h-[calc(100vh-210px)] overflow-y-auto bg-white">
                <ChatMessages messages={messages} />
              </div>
            ) : (
              <div className="grow relative flex items-center justify-center overflow-y-auto h-[calc(100vh-210px)] scroll-smooth scrollbar-none">
                <div className="absolute top-0 left-0 right-0 h-64 max-h-950:h-48 max-h-850:h-40 md:h-36 dark:bg-n-7">
                  <Image
                    className="h-full"
                    src={background}
                    fill
                    alt=""
                  />
                 
                </div>
                <div className="max-w-[66.5rem] mx-auto px-10 pb-10 md:px-0 md:pb-0">
                  <div className="relative rounded-[1.25rem] md:mt-0 md:rounded-none dark:bg-n-6 dark:border-n-5">
                    {newChat ? (
                      <NewChat />
                    ) : (
                      <div>
                        <Head />
                        <div className="">{children}</div>
                      </div>
                    )}
                  </div>
                </div>
                <div>
                </div>
              </div>
            )}
            <Message
              value={message}
              onChange={(e: any) => setMessage(e.target.value)}
              generationMessage={loading}
              placeholder="Ask anything"
              onSubmit={handleSubmit}
            />
          </div>
         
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

export default SecondAi;