import Image from "@/components/Image";
import Message from "@/components/Message";
import ChatMessages from "@/components/Message/chat-messages";
import { createContext, useState } from "react";
import { useMediaQuery } from "react-responsive";
import Head from "./Head";
import NewChat from "./NewChat";

export const ShareChatContext: any = createContext(false);

type ChatProps = {
  newChat?: boolean;
  background?: any;
  generationMessage?: boolean;
  typeChat?: string;
  children?: React.ReactNode;
};

type Message = {
  body: string;
  timestamp: string;
  role: "user" | "bot";
};

const Chat = ({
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
  const [messages, setMessages] = useState<Message[]>([]);
  const [shareVisible, setShareVisible] = useState(false);
  const [visible, setVisible] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setShareVisible(!shareVisible);
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      // setMessages([...messages, { body: message, timestamp: new Date().toISOString(), role: "user" }]);
      setMessages((prev) => [
        ...prev,
        { body: message, timestamp: new Date().toISOString(), role: "user" },
      ]);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/groq/get-response`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: message,
        }),
      });
      const data = await res.json();
      console.log(data);
      setMessages((prev) => [
        ...prev,
        {
          body: data.data.message,
          timestamp: new Date().toISOString(),
          role: "bot",
        },
      ]);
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
            {messages.length > 0 ? (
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
                  {/* <img
                    src="/search.png"
                    width={550}
                    alt=""
                    style={{
                      margin: "auto",
                      transform: "translate(0px, 20px)",
                    }}
                  /> */}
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

export default Chat;
