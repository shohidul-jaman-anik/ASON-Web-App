// Final Final Final pre no delete ever:-
// import { ChangeEventHandler } from "react";
// import TextareaAutosize from "react-textarea-autosize";
// import Link from "next/link";
// import { Tooltip } from "react-tooltip";
// import { twMerge } from "tailwind-merge";
// import Icon from "@/components/Icon";
// import Image from "@/components/Image";
// import AddFile from "./AddFile";
// import Files from "./Files";
// import whiteAppIcon from "../../public/images/white-app-icon.png";
// import { toast } from "react-hot-toast";
// import { HiArrowRight } from "react-icons/hi";

// type MessageProps = {
//   className?: string;
//   value: any;
//   onChange: ChangeEventHandler<HTMLTextAreaElement>;
//   placeholder?: string;
//   generationMessage?: boolean;
//   image?: string;
//   files?: any;
//   hideButtonAdd?: boolean;
//   onSubmit?: () => void;
// };

// const Message = ({
//   className,
//   value,
//   onChange,
//   placeholder,
//   generationMessage,
//   image,
//   files,
//   hideButtonAdd,
//   onSubmit,
// }: MessageProps) => {
//   return (
//     <div
//       className={twMerge(
//         `relative max-w-[66.5rem] w-full mx-auto px-10 pb-8 before:absolute before:left-0 before:right-0 before:bottom-full before:h-8 before:pointer-events-none md:px-5 md:pb-5 md:before:h-6  ${
//           className || ""
//         }`
//       )}
//     >
//       <div className="relative z-2 rounded-xl bg-gradient-to-r from-[#72BBFF] to-[#C390FF] dark:!bg-none dark:!bg-n-1 before:absolute before:inset-0.25 before:bg-n-1 before:rounded-[0.6875rem] dark:before:bg-n-6 !bg-[FF0000]">
//         {(image || files) && <Files image={image} files={files} />}
//         <div
//           className={`relative flex items-center min-h-[4rem] pl-[14px] text-0
//              ${
//             generationMessage
//               ? "pr-3"
//               : hideButtonAdd
//               ? "pr-14"
//               : "pr-16 md:pr-24"
//           }`}
//         >
//           <div className="relative">
//             <AddFile />
//           </div>

//           <Tooltip id="my-tooltip" />
//           {generationMessage ? (
//             <>
//               <div className="grow text-body-2 ml-2 font-small text-[#80878E]">
//                 Message ason
//               </div>

//               <button
//                 className="btn-square btn-medium absolute right-4 bottom-3 md:right-2"
//                 disabled={!generationMessage}
//                 onClick={onSubmit}
//               >
//                 <Image
//                   src="/stop-button.svg"
//                   width={36}
//                   height={36}
//                   alt="Stop"
//                 />
//               </button>
//             </>
//           ) : (
//             <>
//               <TextareaAutosize
//                 className="w-full pl-2 h-12 py-3 bg-transparent text-body-2 text-n-7 outline-none resize-none placeholder:text-n-4 dark:text-n-1 dark:placeholder:text-n-4"
//                 maxRows={8}
//                 autoFocus
//                 value={value}
//                 onChange={onChange}
//                 //if user press enter then submit the message and if user press shift+enter then add new line
//                 onKeyDown={(event) => {
//                   if (event.key === "Enter" && !event.shiftKey) {
//                     event.preventDefault();

//                     if (generationMessage) {
//                       toast.error(
//                         "Please wait for the model to finish its response!"
//                       );
//                     } else {
//                       onSubmit && onSubmit();
//                     }
//                   }
//                 }}
//                 placeholder={placeholder || "Ask anything"}
//               />

//               {/* <button
//                 className="btn-square btn-medium absolute right-4 bottom-3 md:right-2"
//                 disabled={generationMessage}
//                 onClick={onSubmit}
//               >
//                 <Image src="/send.svg" width={40} height={40} alt="Send" />
//               </button> */}

//               <button
//                 className={`absolute right-3 bg-black dark:bg-white hover:bg-n-5 dark:hover:bg-n-1/75 rounded-lg w-9 h-9 transition-colors mr-1`}
//                 disabled={generationMessage}
//                 onClick={onSubmit}
//               >
//                 <HiArrowRight className="w-6 h-6 fill-n-1 dark:fill-n-8 mx-auto " />
//               </button>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Message;





// Running Now:-
import TextareaAutosize from "react-textarea-autosize";
import { twMerge } from "tailwind-merge";
import { HiArrowRight } from "react-icons/hi";
import { PiPaintBrushFill } from "react-icons/pi";
import { MdCode } from "react-icons/md";
import Image from "next/image";
import AddFile from "./AddFile";
import { MessageProps } from "@/hooks/chat/type";
import { buttonClasses, MODEL_TYPES } from "@/utils/messageUtils";
import { useMessageModel } from "@/hooks/useMessageModel";
import { useSession } from "next-auth/react";
import { RiGlobalLine } from "react-icons/ri";
import { RiVoiceprintLine } from "react-icons/ri";
import { useEffect, useRef } from "react";


const Message = ({
  className,
  value,
  onChange,
  placeholder = "Message ason...",
  generationMessage,
  onSubmit,
  setShowPhotoGenerator,
}: MessageProps) => {
  const { activeModel, handleModelChange, selectedImages, selectedCoder } = useMessageModel(setShowPhotoGenerator);
  const { data: session } = useSession();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (generationMessage && textareaRef.current) {
      textareaRef.current.blur();
    }
  }, [generationMessage]);

  return (
    <div
      className={twMerge(
        "relative w-full max-w-[66.5rem] mx-auto py-3 bg-n-1 border dark:border-0 rounded-3xl shadow-lg dark:bg-[#303030] px-4",
        className
      )}
    >
      <TextareaAutosize
        className="w-full px-3 lg:px-2 py-2 lg:py-0 bg-transparent text-gray-900 dark:text-white outline-none resize-none placeholder-gray-400 placeholder:text-sm"
        ref={textareaRef}
        maxRows={8}
        // autoFocus
        value={value}
        onChange={onChange}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (!generationMessage && onSubmit) onSubmit();
          }
        }}
        placeholder={placeholder}
      />

      <div className="flex items-center justify-between mt-1 lg:mt-0">
        <div className="flex lg:flex-wrap items-center space-x-2">
          <AddFile />
          {(selectedImages && session) && (
              <button
            onClick={() => handleModelChange({ modelName: MODEL_TYPES?.IMAGE })}
            className={buttonClasses(MODEL_TYPES?.IMAGE, activeModel)}
          >
            {/* <PiPaintBrushFill className="w-5 h-5 lg:w-3 lg:h-3" /> */}
            <span className="text-sm mt-[1px] lg:mt-0">Generate image</span>
          </button>)}
           {(selectedCoder && session) && (<button
            onClick={() => handleModelChange({ modelName: MODEL_TYPES?.CODER })}
            className={buttonClasses(MODEL_TYPES?.CODER, activeModel)}
          >
            {/* <MdCode className="w-5 h-5 lg:w-3 lg:h-3" /> */}
            <span className="text-sm mt-[1px] lg:mt-0">Generate code</span>
          </button>)}
        </div>

        <div className="flex items-center space-x-2">
          {generationMessage ? (
            <button className="w-8 h-8 lg:w-6 lg:h-6 absolute right-4 bottom-3 lg:bottom-4 lg:right-3" disabled={!generationMessage}>
              <Image src="/stop-button.svg" width={35} height={35} alt="Stop" />
            </button>
          ) : (
            <>
              {/* value && (Only when generationMessage is false) */}
              {
                <button
                  className="w-8 h-8 lg:w-6 lg:h-6 flex items-center justify-center bg-black text-white rounded-full hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-300 transition"
                  onClick={onSubmit}
                >
                  <HiArrowRight className="w-5 h-5 lg:w-4 lg:h-4" />
                </button>
                // : (
                //   <button className="p-2 rounded-full bg-black dark:bg-white hover:bg-n-5 dark:hover:bg-n-1/75 transition">
                //     <RiVoiceprintLine className="w-6 h-6 fill-n-1 dark:fill-n-8 mx-auto" />
                //   </button>
                // )
              }
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Message;