import { Button, Link } from "@nextui-org/react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { FC, ReactNode, useState } from "react";
import { adminDrawerItems } from "@/constants/admin";
import { FaBars, FaTimes } from "react-icons/fa";
import { useSelector } from "react-redux";
import NotAuthorizedAdmin from "@/components/Admins/NotAuthorizedAdmin";
import Logo from "@/components/Logo";

interface DataModel {
  children: ReactNode;
}

const AdminLayout: FC<DataModel> = ({ children }) => {
  const user = useSelector((state: any) => state.user.data);
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // Sidebar toggle state

  // if (user?.role !== "admin") {
  //   return <NotAuthorizedAdmin />;
  // }

  return (
    <div className="bg-n-1 dark:bg-n-6 min-h-screen font-sans flex w-full">
      {/* Sidebar (Drawer) */}
      <div
        className={`fixed top-0 left-0 h-full bg-n-2 dark:bg-n-7 shadow-lg transition-all duration-300 ease-in-out z-30 border-r light:border-gray-200 dark:border-0 overflow-hidden ${
          isSidebarOpen ? "w-72" : "w-0"
        }`}
      >
        <div className="py-6 px-4 flex flex-col gap-3 h-full w-72">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between mb-4 lg:mb-0 px-0">
            <div className="w-24 lg:w-20">
              {/* <h2 className="text-xl font-bold text-n-7 dark:text-n-2 whitespace-nowrap">
              Admin Panel
            </h2> */}
            {/* <Link
                              href='/'
                              className="text-xl md:text-lg font-bold text-n-7 dark:text-n-2 whitespace-nowrap"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Back to Home
                            </Link> */}
            <Logo />
            </div>
            <Button
              isIconOnly
              variant="light"
              // className="md:hidden"
              onClick={() => setIsSidebarOpen(false)}
            >
              <FaTimes className="text-lg text-gray-600 dark:text-n-2" />
            </Button>
          </div>

          {/* Sidebar Items */}
          {adminDrawerItems.map((e, key) => (
            <div className="flex flex-col gap-3 w-full" key={key}>
              {e?.items.map((item, idx) => {
                const isActive = pathname.includes(item.link);
                return (
                  <Button
                    key={idx}
                    variant={isActive ? "solid" : "light"}
                    color={isActive ? "primary" : "default"}
                    as={NextLink}
                    href={item?.link}
                    aria-checked={isActive}
                    className={`justify-start !px-4 h-12 rounded-xl bg-n-1 dark:bg-n-6 hover:dark:bg-n-5 dark:text-n-2 text-n-7 transition-all duration-200 ${
                      isActive
                        ? "bg-[#E7E9EB] dark:!bg-n-5 border dark:border-0 shadow font-semibold"
                        : ""
                    }`}
                    startContent={
                      <div
                        aria-checked={isActive}
                        className={`w-8 h-8 flex justify-center items-center rounded-lg transition-colors duration-200 ${
                          isActive
                            ? "bg-n-1 text-indigo-600"
                            : "bg-gray-200 text-gray-600"
                        }`}
                      >
                        <item.icon className="text-lg" />
                      </div>
                    }
                    size="lg"
                    fullWidth
                  >
                    {item?.title}
                  </Button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Overlay for Mobile (closes sidebar when clicked outside) */}
      {/* {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )} */}

      {/* Main Content: super power md:ml-64 */}
      <div
        className={`flex-1 overflow-auto transition-all duration-300 ${
          isSidebarOpen ? "ml-72 lg:ml-0" : "ml-0 lg:ml-0"
        }`}
      >
        {/* Mobile Toggle Button */}
        <Button
          isIconOnly
          variant="light"
          className={`fixed top-4 left-3 z-40 transition-opacity duration-300 ${
            isSidebarOpen ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          onClick={() => setIsSidebarOpen(true)}
        >
          <FaBars className="text-lg text-gray-600 dark:text-n-2" />
        </Button>

        {/* Content Area */}
        <div className="p-14 md:p-6 md:!pt-14 lg:p-8 lg:!pt-13">{children}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
