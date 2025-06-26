import { useState, useEffect } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import Header from "@/components/Header";
import useMobile from "@/hooks/useMobile";
import { useSession } from "next-auth/react";
import Image from "@/components/Image";

import { useSelector, useDispatch } from "react-redux";
import { RootReducerType, store } from "@/hooks/store";
import {
  setLeftSidebarVisible,
  toggleLeftSidebar,
} from "@/hooks/ui/controller";
import {
  BsLayoutSidebarInset,
  BsLayoutSidebarInsetReverse,
} from "react-icons/bs";
import { changeChat } from "@/hooks/ui/controller";

type LayoutProps = {
  children: React.ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
  const { data: session } = useSession();
  const leftSidebarVisible = useSelector(
    (e: RootReducerType) => e?.ui?.leftSidebarVisible
  );
  const dispatch = useDispatch();
  const currChat = useSelector((e: RootReducerType) => e?.ui?.currChat);
  const { models } = useSelector((state: RootReducerType) => state?.chatModels);
  console.log("session from Layout", session);

  // Check if currChat is in the enabled models:-
  const enabledModels = models.filter((model) => model?.enabled === true);
  const selectedModel = enabledModels.find((m) => m?.title === currChat);
  const isModelAvailable = enabledModels.some((model) =>
    model?.title?.includes(currChat)
  );
  // const defaultModel = enabledModels.find((m) => m?.default);

  const handleToggleSidebar = () => {
    dispatch(toggleLeftSidebar());
  };

  const handleSetSidebarVisible = (visible: boolean) => {
    dispatch(setLeftSidebarVisible(visible));
  };

  useEffect(() => {
    if (!session) {
      store.dispatch(changeChat("Llama-3.3-70B"));
      localStorage.setItem("currChat", "Llama-3.3-70B");
    } else{
      store.dispatch(changeChat(`${currChat}`));
      localStorage.setItem("currChat", `${currChat}`);
    }
  }, [session, currChat]);

  return (
    <div
      className={`
      ${
        leftSidebarVisible && session ? "ml-72 lg:ml-0" : "ml-0 lg:ml-0"
      } pr-5 transition-[padding] md:p-0`}

      // className={`
      // ${
      //   leftSidebarVisible && session ? "pl-72 lg:!pl-64 xl:!pl-64" : "pl-5"
      // } pr-5 transition-[padding] md:p-0`}
    >
      <LeftSidebar
        model={currChat}
        visible={leftSidebarVisible}
        onClick={handleToggleSidebar}
        isModelAvailable={isModelAvailable}
        selectedModel={selectedModel?.history}
      />
      <div className="flex h-screen py-6 h-screen-ios md:py-0">
        {/* pt-16 */}
        <div
          className={`relative flex flex-col max-w-full overflow-y-auto grow rounded-xl bg-n-1 dark:bg-n-6 scroll-smooth scrollbar-none md:rounded-none`}
        >
          {!session && <Header />}
          <div className="flex flex-col justify-between overflow-y-auto grow scroll-smooth scrollbar-none">
            <>{children}</>

            <div>
              {session && (
                <button
                  className="sm:hidden md:hidden lg:hidden ml-1 mb-1 z-50 w-10 h-10"
                  onClick={handleToggleSidebar}
                >
                  <Image
                    src={
                      !leftSidebarVisible
                        ? "/layout-sidebar-inset.svg"
                        : "/layout-sidebar-inset-reverse.svg"
                    }
                    alt="Toggle Sidebar"
                    width={50}
                    height={50}
                  />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;






// user haven't running subscription that time show this on setting page:-
{/* <div class="w-full lg:w-1/2 px-4">
  <div class="bg-white border-t border-b sm:rounded sm:border shadow">
    <div class="border-b">
      <div class="flex justify-between px-6 -mb-px">
        <h3 class="text-blue-dark py-4 font-normal text-lg">Recent Activity</h3>
      </div>
    </div>
    <div>
      <div class="text-center px-6 py-4">
        <div class="py-8">
          <div class="mb-4">
            <svg
              class="inline-block fill-current text-grey h-16 w-16"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
            >
              <path d="M11.933 13.069s7.059-5.094 6.276-10.924a.465.465 0 0 0-.112-.268.436.436 0 0 0-.263-.115C12.137.961 7.16 8.184 7.16 8.184c-4.318-.517-4.004.344-5.974 5.076-.377.902.234 1.213.904.959l2.148-.811 2.59 2.648-.793 2.199c-.248.686.055 1.311.938.926 4.624-2.016 5.466-1.694 4.96-6.112zm1.009-5.916a1.594 1.594 0 0 1 0-2.217 1.509 1.509 0 0 1 2.166 0 1.594 1.594 0 0 1 0 2.217 1.509 1.509 0 0 1-2.166 0z" />
            </svg>
          </div>
          <p class="text-2xl text-grey-darker font-medium mb-4">
            No buys or sells yet
          </p>
          <p class="text-grey max-w-xs mx-auto mb-6">
            You've successfully linked a payment method and can start buying
            digital currency.
          </p>
          <div>
            <button
              type="button"
              class="bg-blue hover:bg-blue-dark text-white border border-blue-dark rounded px-6 py-4"
            >
              Buy now
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>; */}
