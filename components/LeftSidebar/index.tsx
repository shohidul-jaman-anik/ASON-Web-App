import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import {
  BsLayoutSidebarInset,
  BsLayoutSidebarInsetReverse,
} from "react-icons/bs";
import VideoCard from "../Card/VideoCard";
// import { useSelector } from "react-redux";
import fetchChatHistory from "app/api/chat/fetchChatHistory";
import { useRouter } from "next/navigation";
// import { RootReducerType } from "@/hooks/store";
import LeftHead from "./LeftHead";

import Header from "@/components/Header";
import { useSelector, useDispatch } from "react-redux";
import { RootReducerType, store } from "@/hooks/store";
import {
  setLeftSidebarVisible,
  toggleLeftSidebar,
} from "@/hooks/ui/controller";
// import ModelPicker from "./ModelPicker";
import ToggleChatSwitch from "./ChatSelector/ToggleChatSwitch";
import Image from "@/components/Image";

type LeftSidebarProps = {
  onClick: () => void;
  visible: boolean;
  model: string;
  isModelAvailable?: boolean;
  selectedModel?: string;
};

const LeftSidebar = ({
  onClick,
  visible,
  model,
  isModelAvailable,
  selectedModel,
}: LeftSidebarProps) => {
  const dispatch = useDispatch();
  const { data: session } = useSession();
  const pathname = usePathname();
  const chatSessionId = pathname?.replace(`/chat/${model}/`, "");
  const user = useSelector((state: any) => state.user.data);
  const router = useRouter();
  const userId = user?._id || null;
  const {
    data: aiSessions,
    isLoading,
    error,
    refetch,
  } = fetchChatHistory(userId, `groq`); //`${selectedModel}`
  const currChat = useSelector((e: RootReducerType) => e?.ui.currChat);
  const [hoveredSession, setHoveredSession] = useState<
    string | null | undefined
  >(null);

  const leftSidebarVisible = useSelector(
    (e: RootReducerType) => e?.ui?.leftSidebarVisible
  );
  // console.log(session);

  const handleToggleSidebar = () => {
    dispatch(toggleLeftSidebar());
  };

  const handleSetSidebarVisible = (visible: boolean) => {
    dispatch(setLeftSidebarVisible(visible));
  };

  useEffect(() => {
    if (userId) {
      refetch();
    }
  }, [userId, refetch]);

  const sortedChats = aiSessions
    ? [...aiSessions].sort(
        (a, b) =>
          new Date(b?.createdAt).getTime() - new Date(a?.createdAt).getTime()
      )
    : [];

  const submitForm = useCallback(
    (sessionId: string) => {
      router.push(`/chat/${model}/${sessionId}`);
    },
    [router, model]
  );

  const rightSideItem = pathname.includes("/video") ? (
    <VideoCard />
  ) : (
    <div className="flex flex-col h-full">
      <div className="mb-0 lg:mt-4">
        <Header />
        <ToggleChatSwitch />
        {/* {currChat} */}
      </div>

      <div className="flex-1 overflow-auto h-fit scroll-smooth scrollbar-none">
        {isModelAvailable ? (
          <div className="flex flex-col gap-2 relative">
            {error && (
              <div
                className={`
                       flex justify-between items-center shadow bg-red-100 text-red-700 p-2 rounded-xl cursor-pointer mb-1`}
              >
                <h6 className="flex-1 overflow-hidden pl-2 line-clamp-1 pr-6 normal-case text-sm">
                  Error: {error?.message || "Uexpected history error."}
                </h6>
              </div>
            )}
            {isLoading
              ? [1, 2, 3, 4, 5, 6].map((e) => (
                  <div
                    key={e}
                    className="flex flex-col bg-n-1 dark:bg-n-6 hover:dark:bg-n-5 my-1 px-4 py-3 rounded-xl animate-pulse cursor-pointer shadow"
                  >
                    <div className="flex-1 overflow-hidden">
                      <div className="h-3 rounded-xl w-[30%] bg-n-4/50 dark:bg-slate-50 flex justify-center" />
                    </div>
                  </div>
                ))
              : sortedChats.map((chat, key) => (
                  <div
                    key={key}
                    onMouseEnter={() => setHoveredSession(chat?.sessionId)}
                    onMouseLeave={() => setHoveredSession(null)}
                  >
                    <div
                      className={`
                       flex justify-between items-center shadow bg-n-1 dark:bg-n-6 hover:dark:bg-n-5 dark:text-n-2 p-2 rounded-xl cursor-pointer mb-1 ${
                         chat?.sessionId === chatSessionId
                           ? "bg-[#E7E9EB] dark:!bg-n-5 border dark:border-0 shadow"
                           : ""
                       }`}
                    >
                      <h6
                        onClick={() =>
                          chat?.sessionId && submitForm(chat?.sessionId)
                        }
                        className="flex-1 overflow-hidden pl-2 line-clamp-1 pr-6 normal-case text-sm"
                      >
                        {chat?.responses[0]?.prompt}
                      </h6>
                      {chat?.sessionId === hoveredSession && (
                        <LeftHead
                          objectId={chat?._id}
                          model="groq"
                          hovereSessionId={hoveredSession}
                          chatSessionId={chatSessionId}
                          refetch={refetch}
                        />
                      )}
                    </div>
                  </div>
                ))}
          </div>
        ) : (
          <div className="relative mt-3">
            <div className="cursor-pointer shadow bg-n-1 dark:bg-n-6 hover:dark:bg-n-5 dark:text-n-2 p-2 rounded-xl">
              <h6 className="normal-case text-sm line-clamp-1 pl-2">
                Generating a beautiful boys pic...
              </h6>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div
        className={`fixed top-0 left-0 bottom-0 flex flex-col pt-6 transition-[width] overflow-hidden z-50 2xl:transition-all ${
          visible && session
            ? "w-72  2xl:shadow-2 2xl:bg-n-2 md:w-fit md:translate-x-0 dark:2xl:bg-n-8"
            : "w-0 md:w-fit md:-translate-x-full"
        }`}
      >
        <div
          className="px-4 overflow-y-auto w-72 scroll-smooth scrollbar-none"
          style={{ justifyContent: "center" }}
        >
          {session ? (
            <div className="flex flex-col h-[calc(100vh-48px)] gap-4 overflow-y-auto scroll-smooth scrollbar-none">
              {rightSideItem}
            </div>
          ) : null}
        </div>
      </div>

      {session && (
        <button
          className="sm:block md:block lg:block hidden fixed top-1 left-[10px] z-50 w-8 h-8"
          onClick={handleToggleSidebar}
        >
          <Image
            src={
              !leftSidebarVisible
                ? "/layout-sidebar-inset.svg"
                : "/layout-sidebar-inset-reverse.svg"
            }
            alt="Toggle Sidebar"
            width={26}
            height={26}
          />
        </button>
      )}
    </>
  );
};

export default LeftSidebar;
