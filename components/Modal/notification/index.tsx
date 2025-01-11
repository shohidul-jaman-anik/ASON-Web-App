"use client";

import type { CardProps } from "@nextui-org/react";

import React, { FC, useState } from "react";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Chip,
  Tabs,
  Tab,
  ScrollShadow,
  CardFooter,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalContent,
} from "@nextui-org/react";

import NotificationItem from "./NotificationItem";
import { useSelector } from "react-redux";
import { RootReducerType, store } from "@/hooks/store";
import { closeModel } from "@/hooks/model/controller";

type Notification = {
  id: string;
  isRead?: boolean;
  avatar: string;
  description: string;
  name: string;
  time: string;
  type?: "default" | "request" | "file";
};

const notifications = [
  [
    {
      id: "1",
      isRead: false,
      avatar: "/menu.png",
      description: "modified the Brand logo file.",
      name: "Ben Berman",
      time: "7 hours ago",
      type: "file",
    },
    {
      id: "2",
      isRead: false,
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
      description: "liked your post.",
      name: "Jane Doe",
      time: "Yesterday",
    },
    {
      id: "3",
      isRead: true,
      avatar: "https://i.pravatar.cc/150?u=a04258a2462d826712d",
      description: "started following you.",
      name: "John Smith",
      time: "Yesterday",
    },
    {
      id: "4",
      isRead: true,
      avatar: "https://i.pravatar.cc/150?u=a04258a24a2d826712d",
      description: "mentioned you in a post.",
      name: "Jacob Jones",
      time: "2 days ago",
    },
    {
      id: "5",
      isRead: true,
      avatar: "https://i.pravatar.cc/150?u=a04458a24a2d826712d",
      description: "commented on your post.",
      name: "Amelie Dawson",
      time: "4 days ago",
    },
  ],
  [
    {
      id: "6",
      isRead: false,
      avatar: "https://i.pravatar.cc/150?u=a04258114e29026708c",
      description: "requested to join your Acme organization.",
      name: "Tony Reichert",
      time: "2 hours ago",
      type: "request",
    },
    {
      id: "7",
      isRead: false,
      avatar: "https://i.pravatar.cc/150?u=a04258114e29026708c",
      description: "requested to join your Acme organization.",
      name: "Tony Reichert",
      time: "2 hours ago",
      type: "request",
    },
    {
      id: "8",
      isRead: false,
      avatar: "https://i.pravatar.cc/150?u=a04258114e29026708c",
      description: "requested to join your Acme organization.",
      name: "Tony Reichert",
      time: "2 hours ago",
      type: "request",
    },
  ],
];

const NotificationModel = () => {
  const state = useSelector((e: RootReducerType) => e?.model.status);
  const [activeTab, setActiveTab] = useState(0);

  const activeNotifications = notifications[activeTab];

  return (
    <Modal
      placement="center"
      isOpen={state == "notification"}
      size="md"
      onClose={() => {
        store.dispatch(closeModel());
      }}
    >
      <ModalContent>
        <ModalHeader className="flex flex-col px-0">
          <div className="flex w-full items-center justify-between px-5 py-2">
            <div className="inline-flex items-center gap-1">
              <h4 className="inline-block align-middle text-large font-medium">
                Notifications
              </h4>
              <Chip size="sm" variant="flat">
                12
              </Chip>
            </div>
          </div>
          {/* <Tabs
            aria-label="Notifications"
            classNames={{
              base: "w-full",
              tabList:
                "gap-6 px-6 py-0 w-full relative rounded-none border-b border-divider",
              cursor: "w-full",
              tab: "max-w-fit px-2 h-12",
            }}
            color="primary"
            selectedKey={activeTab}
            variant="underlined"
            onSelectionChange={(e: any) => setActiveTab(e)}
          >
            {["Notification", "Friend Request"].map((e, key) => (
              <Tab key={key} title={e} />
            ))}
          </Tabs> */}
        </ModalHeader>
        <ModalBody className="w-full gap-0 p-0">
          <ScrollShadow className="h-[500px] w-full">
            {activeNotifications.map((e) => (
              <NotificationItem key={e.id} {...(e as any)} />
            ))}
          </ScrollShadow>
        </ModalBody>
        {/* <ModalFooter className="justify-end gap-2 px-4">
          <Button variant={"flat"}>Settings</Button>
          <Button variant="flat">Archive All</Button>
        </ModalFooter> */}
      </ModalContent>
    </Modal>
  );
}

export default NotificationModel
