import { useState } from "react";
import LeftSidebar from "@/components/LeftSidebar";
import Header from "@/components/Header";
import useMobile from "@/hooks/useMobile";
import { useSession } from "next-auth/react";

type LayoutProps = {
  children: React.ReactNode;
};


const Layout = ({ children }: LayoutProps) => {
  const [visible, setVisible] = useState<boolean>(true);
  const { data: session } = useSession();

  const isMobile = useMobile(setVisible);
  
  
  return (
    <div className={`
      ${visible && session ? "pl-72" : "pl-5"} pr-5 transition-[padding] md:p-0`}>
      <LeftSidebar visible={visible} onClick={() => setVisible(!visible)} />
      <div className="flex h-screen py-6 h-screen-ios md:py-0">
        <div className="relative flex flex-col max-w-full pt-16 overflow-y-auto grow bg-n-1 rounded-xl dark:bg-n-6 scroll-smooth scrollbar-none md:rounded-none">
          <Header visible={visible} onClick={() => setVisible(!visible)} />
          <div className="flex flex-col overflow-y-auto grow scroll-smooth scrollbar-none">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
