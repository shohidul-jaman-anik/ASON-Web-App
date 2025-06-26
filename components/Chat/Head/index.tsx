import { writeText } from "clipboard-polyfill";
import { toast } from "react-hot-toast";
import { useContext, useState } from "react";
import MenuСhat from "@/components/MenuСhat";
import Dropdown from "@/components/Dropdown";
import Icon from "@/components/Icon";
import { ShareChatContext } from "../../Chat";
import DropdownButton from "@/components/DropdownButton";
import TooltipComponent from "@/components/TooltipComponent";
import { IoMdCheckmark } from "react-icons/io";
import { RxSpeakerLoud } from "react-icons/rx";
import { LuCopy } from "react-icons/lu";

type HeadProps = {
  text?: string;
};

const Head = ({ text }: HeadProps) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await writeText(text);
      toast.success("Copied to clipboard!");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      toast.error("Failed to copy text.");
    }
  };

  // Retrieve context
  const context = useContext(ShareChatContext);
  // console.log(context,"context check")

  if (!context) {
    console.error("ShareChatContext.Provider is missing.");
    return null; // Avoid rendering if context is not available
  }

  const { handleClick } = context;

  return (
    // relative z-5 flex items-center h-[4.625rem] pl-7 pr-8 md:px-5
    <div className="relative z-10 flex w-fit mt-3">
      {/* <div className="w-[calc(100%-11.75rem)] lg:w-[calc(100%-11rem)] md:w-[calc(100%-7.7rem)]">
                <MenuСhat />
            </div> */}

      {/* <button className="btn-dark btn-medium h-9 mr-6 lg:mr-5 md:mr-2" onClick={handleClick}>
                <span>Share</span>
                <Icon className="md:hidden" name="send" />
            </button> */}

      {/* {text && <Dropdown items={options} />} */}

      {text && (
        <div className="flex space-x-[2px] items-center mt-1">
          {/* <TooltipComponent
            content={speaking ? "Stop" : "Read Aloud"}
            content="Read Aloud"
          >
            <button
              // onClick={speaking ? cancel : handleAudioClick}
              className="flex items-center p-2 hover:bg-gray-100 hover:dark:bg-n-6 rounded-lg"
            >
              {speaking ? (
            <FaCircleStop className="w-5 h-5 text-gray-600" />
          ) : (
            <RxSpeakerLoud className="w-5 h-5 text-gray-600" />
          )}
              <RxSpeakerLoud className="w-5 h-5 text-gray-600 dark:text-n-9" />
            </button>
          </TooltipComponent> */}
          
          <TooltipComponent content={copied ? "copied" : "Copy"}>
            <button
              onClick={() => copyToClipboard(text)}
              className="flex items-center p-2 hover:bg-gray-100 hover:dark:bg-n-6 rounded-lg"
            >
              {copied ? (
                <IoMdCheckmark className="w-4 h-4 text-gray-600 dark:text-n-9" />
              ) : (
                <LuCopy className="w-5 h-5 text-gray-600 dark:text-n-9" />
              )}
            </button>
          </TooltipComponent>
        </div>
      )}
    </div>
  );
};

export default Head;
