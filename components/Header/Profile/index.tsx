"use client";
import DropdownButton from "@/components/DropdownButton";
import Image from "@/components/Image";
import { Menu, Transition } from "@headlessui/react";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@nextui-org/react";
import { signOut } from "next-auth/react";
import { changeModelStatus } from "@/hooks/model/controller";
import { clearMessages } from "@/hooks/chat/controller";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";

type ProfileProps = {};

const Profile = ({}: ProfileProps) => {
  const isLightMode = true;
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const dispatch = useDispatch();
  const { theme, setTheme } = useTheme();


  const menu = [
    // {
    //   title:"Models",
    //   icon:"ai_models",
    //   onClick: () => {
    //     dispatch(changeModelStatus("create-model"));
    //   },
    // },
    {
      title: "Plans",
      icon: "manage",
      url: "/pricing-and-payment",
    },
    {
      title: "Legal",
      icon: "legal",
      url: "/legal",
    },
    {
      title: "Contact",
      icon: "contact",
      url: "/contact",
    },
    // {
    //   title: "Suggestions",
    //   icon: "suggestions",
    //   url: "/suggestions",
    // },
    {
      title: "Invite",
      icon: "invite-friends",
      onClick: () => {
        dispatch(changeModelStatus("invite-friends"));
      },
    },
    {
      title: "Settings",
      icon: "settings",
      url: "/settings",
    },

    // {
    //   title: isLightMode ? "Light theme" : "Dark theme",
    //   icon: isLightMode ? "sun" : "moon",
    //   onClick: () => {
    //     if (isLightMode) {
    //       setColorMode("dark");
    //     } else {
    //       setColorMode("light");
    //     }
    //   },
    // },
    {
      title: "Logout",
      icon: "logout",
      onClick: () => onOpen(),
    },
    {
      title: "Dashboard",
      icon: "settings",
      url: "/admin/dashboard",
    },
  ];


  const handleLogout = async () => {
    const data = await signOut({ redirect: false, callbackUrl: "/" });
    dispatch(clearMessages());
    setTheme("light");
    setTimeout(() => {
      window.location.href = data?.url;
    }, 100);
  };

  return (
    <div className="relative z-10 ml-0 mr-0">
      <Menu>
        <Menu.Button className="relative shrink-0 w-9 h-9">
          {/* <Image
            className="w-full h-full object-cover rounded-full opacity-100"
            src="/images/avatar.jpg"
            width={36}
            height={36}
            alt="Avatar"
            priority
          />
          <div className="absolute -top-1 -right-1 w-4 h-4 border-2 border-n-1 bg-color-5 rounded-full dark:border-n-6"></div> */}

          {/* light mood */}
          <div className="dark:hidden block">
            <Image src="/menu1.svg" width={25} height={25} alt="" />
          </div>
          {/* Dark mood */}
          <div className="hidden dark:block">
            <Image src="/white-menu.png" width={25} height={25} alt="" />
          </div>
        </Menu.Button>
        <Transition
          enter="transition duration-100 ease-out"
          enterFrom="transform scale-95 opacity-0"
          enterTo="transform scale-100 opacity-100"
          leave="transition duration-75 ease-out"
          leaveFrom="transform scale-100 opacity-100"
          leaveTo="transform scale-95 opacity-0"
        >
          {/* -right-0.5 w-[18.125rem] */}
          <Menu.Items className="absolute top-full w-[15.125rem] md:w-[12rem] mt-2 p-5 bg-n-1 rounded-2xl shadow-modal outline-none dark:bg-n-6">
            {menu.map((item: any, index) => (
              <Menu.Item className="mb-1 last:mb-0" key={index} as="div">
                <DropdownButton item={item} />
              </Menu.Item>
            ))}
          </Menu.Items>
        </Transition>
      </Menu>
      <Modal
        className="border border-n-3 rounded-[1.25rem] bg-n-2 dark:border-n-5 dark:bg-n-8"
        placement="center"
        isOpen={isOpen}
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Logout</ModalHeader>
              <ModalBody>
                <p>Are you sure you want to logout?</p>
              </ModalBody>
              <ModalFooter>
                <Button
                  className="btn-stroke dark:hover:text-n-2 hover:border-0 mr-0"
                  color="danger"
                  variant="light"
                  onPress={onClose}
                >
                  Cancel
                </Button>
                <Button
                  color="secondary"
                  className="bg-black hover:bg-n-6 text-n-2 px-4"
                  onPress={handleLogout}
                >
                  Logout
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
};

export default Profile;
