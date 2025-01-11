import { ChangeEventHandler } from "react";
import TextareaAutosize from "react-textarea-autosize";
import Link from "next/link";
import { Tooltip } from "react-tooltip";
import { twMerge } from "tailwind-merge";
import Icon from "@/components/Icon";
import Image from "@/components/Image";
import AddFile from "./AddFile";
import Files from "./Files";
import whiteAppIcon from "../../public/images/white-app-icon.png";

type MessageProps = {
  className?: string;
  value: any;
  onChange: ChangeEventHandler<HTMLTextAreaElement>;
  placeholder?: string;
  generationMessage?: boolean;
  image?: string;
  files?: any;
  hideButtonAdd?: boolean;
  onSubmit?: () => void;
};

const Message = ({
  className,
  value,
  onChange,
  placeholder,
  generationMessage,
  image,
  files,
  hideButtonAdd,
  onSubmit,
}: MessageProps) => {
  return (
    <div
      className={twMerge(
        `relative max-w-[66.5rem] w-full mx-auto px-10 pb-8 before:absolute before:left-0 before:right-0 before:bottom-full before:h-8 before:pointer-events-none md:px-5 md:pb-5 md:before:h-6  ${
          className || ""
        }`
      )}
    >
      <div className="relative z-2 rounded-xl bg-gradient-to-r from-[#72BBFF] to-[#C390FF] before:absolute before:inset-0.25 before:bg-n-1 before:rounded-[0.6875rem] dark:before:bg-n-6">
        {(image || files) && <Files image={image} files={files} />}
        <div
          className={`relative flex items-center min-h-[4rem] pl-[14px] text-0  ${
            generationMessage
              ? "pr-4"
              : hideButtonAdd
              ? "pr-14"
              : "pr-32 md:pr-24"
          }`}
        >
           <div
            className="relative"
          >
           <AddFile />
          </div> 
              

          <Tooltip id="my-tooltip" />
          {generationMessage ? (
            <>
              <div className="grow text-body-2 font-semibold">
              ason is thinking...
              </div>
              

               <button className="btn-square btn-medium absolute right-4 bottom-3 md:right-2" disabled={!generationMessage} 
                 onClick={onSubmit} >
                  
                  <Image src="/stop-button.svg" width={40} height={40} alt="Stop" />
                </button>
            </>
          ) : (
            <>
              <TextareaAutosize
                className="w-full pl-2 h-12 py-3 bg-transparent text-body-2 text-n-7 outline-none resize-none placeholder:text-n-4 dark:text-n-1 dark:placeholder:text-n-4"
                maxRows={5}
                autoFocus
                value={value}
                onChange={onChange}
                //if user press enter then submit the message and if user press shift+enter then add new line
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    onSubmit && onSubmit();
                  }
                }}
                 
                placeholder={placeholder || "Ask me anything"}
              />
            
                <button className="btn-square btn-medium absolute right-4 bottom-3 md:right-2" disabled={generationMessage} 
                 onClick={onSubmit} >
                  <Image src="/send.svg" width={40} height={40} alt="Send" />
                </button>
              {/* )} */}
            </>
          )}
        </div>
      </div>
     
    </div>
  );
};

export default Message;
