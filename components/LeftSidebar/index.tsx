import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BsLayoutSidebarInset, BsLayoutSidebarInsetReverse } from "react-icons/bs";
import VideoCard from "../Card/VideoCard";


type LeftSidebarProps = {
  onClick: () => void;
  visible: boolean;
};

const LeftSidebar = ({ onClick, visible }: LeftSidebarProps) => {
  const [activeId, setActiveId] = useState<any>("0");
  const { data: session } = useSession();
  const pathname = usePathname();


  const rightSideItem = pathname.includes("/video") ? (
    <VideoCard />
  ) : (
    <div className="relative">
      <div className="cursor-pointer shadow text-black dark:text-white bg-white  p-3 rounded-xl">
        <h6 className="normal-case text-sm line-clamp-1">Give me code about authentication using mern</h6>
      </div>
    </div>
  );

  return (
    <>
      <div
        className={`fixed top-0 left-0 bottom-0 flex flex-col pt-6 transition-[width] overflow-hidden 2xl:z-20 2xl:transition-all md:top-16 md:pt-10 md:bg-n-1 dark:md:bg-n-6 dark:md:shadow-[inset_-0.0625rem_0_0_0_#393E44] ${visible
          ? "w-72 2xl:shadow-2 2xl:bg-n-1 md:w-[19rem] md:translate-x-0 dark:2xl:bg-n-7"
          : "w-0 md:w-[19rem] md:-translate-x-full"
          }`}
        style={{ background: "#f0f3f8" }}
      >
        <div className="px-4 overflow-y-auto  w-72 scroll-smooth scrollbar-none" style={{justifyContent: "center"}}>
        
        {session ? (
              <div className="flex flex-col gap-4 h-[calc(100vh-100px)] overflow-y-auto scroll-smooth scrollbar-none">
                {[1, 2, 3, 4, 5].map((e, key) => {
                  return rightSideItem;
                })}
              </div>
            ) : (
              null
            )}
            
        </div>


       
      </div>
      {session &&
      <button className="sm:hidden md:hidden fixed bottom-[20px] left-[20px] z-50 w-8 h-8 " onClick={onClick}>
        {!visible ? <BsLayoutSidebarInset className="w-8 h-8 z-50 m-auto " /> : <BsLayoutSidebarInsetReverse className="w-8 h-8 z-50 m-auto " />}
        </button>
      }
    </>
  );
};

export default LeftSidebar;
