import React from 'react';
import ToggleChatSwitch from './ToggleChatSwitch';

type AddChatProps = {};

const ChatSelector: React.FC<AddChatProps> = () => {
  return (
    <div className="p-14 sm:p-5 md:p-8 lg:p-10 rounded-lg mx-auto py-24">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Select Your AI Model</h2>
      </div>
      <div className="flex items-center justify-between gap-5">
        <p className="text-md sm:hidden md:hidden mt-[5px]">
          Choose the AI model you want to interact with:
        </p>
        <p className="text-md sm:block md:block hidden">
          Choose AI model:
        </p>
        <ToggleChatSwitch />
      </div>
    </div>
  );
};

export default ChatSelector;
