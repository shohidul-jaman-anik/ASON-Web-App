"use client";
import { closeModel } from "@/hooks/model/controller";
import { RootReducerType, store } from "@/hooks/store";
import {
  Modal,
  ModalContent,
} from "@nextui-org/react";
import { useSelector } from "react-redux";
import ChatSelector from "@/components/LeftSidebar/ChatSelector";

const CreateModel = () => {
  const state = useSelector((e: RootReducerType) => e?.model?.status);

  return (
    <Modal 
    className="max-w-[42%] sm:max-w-[95%] md:max-w-[60%] lg:max-w-[60%] xl:max-w-[60%] border border-n-3 rounded-[1.25rem] bg-n-2 dark:border-n-5 dark:bg-n-8"
    key={state}
      isOpen={state == "create-model"}
      placement="center"
      onClose={() => {
        store.dispatch(closeModel());
      }}
    >
      <ModalContent>
          <ChatSelector />
      </ModalContent>
    </Modal>
  );
};

export default CreateModel;