import { useState, useEffect } from "react";
import Image from "@/components/Image";
import TypingIndicator from "@/components/Message/typing-indicator";
import Spinner from "@/components/Spinner";
import Export from "@/components/Export";

type PhotoGeneratorProps = {
  messages: {
    role: string;
    prompt?: string;
    err?: string;
    timestamp: string;
  }[];
  isGenerating: boolean;
};

const PhotoGenerator = ({ messages, isGenerating }: PhotoGeneratorProps) => {
  const [imageLoaded, setImageLoaded] = useState<{ [key: number]: boolean }>(
    {}
  );

  useEffect(() => {
    if (isGenerating) {
      setImageLoaded({});
    }
  }, [isGenerating]);

  const handleImageLoad = (index: number) => {
    setImageLoaded((prev) => ({ ...prev, [index]: true }));
  };

  const handleImageError = (index: number) => {
    setImageLoaded((prev) => ({ ...prev, [index]: false }));
  };


  const detailsPhoto = [
    {
        label: "Image name",
        value: "3D Hi Fi Retro Futuristic Character",
    },
    {
        label: "AI model",
        value: "Serper v6",
    },
    {
        label: "Size",
        value: "2048x2048",
    },
];

  return (
    <div className="max-w-[66.5rem] flex flex-col space-y-4 p-4 mx-auto px-10 md:px-5 mb-14">
      {messages.map((message, index) => (
        <div key={index}>
          {/* User Prompt Message */}
          {message?.prompt && message.role === "user" && (
            <div className="flex justify-end max-w-[90%] sm:max-w-[100%] my-2">
              <p className="w-fit text-sm md:text-base bg-n-2 text-gray-800 px-4 py-2 rounded-2xl">
                {message?.prompt}
              </p>
            </div>
          )}

          {/* Generating Indicator or Loading Placeholder */}
          {index === messages.length - 1 && isGenerating && (
            // <div className="max-w-[45%] mt-5 sm:max-w-[100%] h-[28rem] bg-gray-300 animate-pulse rounded-3xl dark:bg-gray-600"></div>
            <TypingIndicator />
          )}

          {/* AI Response Image */}
          {message?.prompt && message.role === "bot" && (
            <div className="max-w-[45%] sm:max-w-[100%] rounded-2xl py-3">
              <div className="flex-row justify-start pb-2 relative">
                <div className="relative">
                  {/* Image with smooth transition ONLY for the latest image */}
                  <Image
                    className={`w-full h-full object-cover rounded-3xl ${
                      index === messages.length - 1
                        ? imageLoaded[index]
                          ? "transition-all duration-700 opacity-100 scale-100"
                          : "opacity-0 scale-95"
                        : "opacity-100"
                    }`}
                    onLoad={() => handleImageLoad(index)}
                    onError={() => handleImageError(index)}
                    src={message?.prompt}
                    width="360"
                    height="360"
                    alt="Generated Image"
                  />
                  {/* Loading Placeholder (Only for latest image) */}
                  {/* <div className="absolute inset-0 bg-gray-300 dark:bg-gray-600 animate-pulse rounded-3xl"></div> */}
                  {index === messages.length - 1 && !imageLoaded[index] && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-300 dark:bg-gray-600 animate-pulse rounded-3xl">
                      <Spinner />
                    </div>
                  )}
                </div>
                {/* Error Message */}
                {message?.err && (
                  <div className="text-red-500 normal-case text-sm">
                    {message?.err}
                  </div>
                )}
              </div>
            </div>
          )}
          {/* {message?.prompt && message.role === "bot" && (
                  <Export
                  image={message?.prompt}
                  className="mt-4 !w-fit"
                  details={detailsPhoto}/>
                )} */}
        </div>
      ))}
    </div>
  );
};

export default PhotoGenerator;






// previous origianl:-
// import { useState } from "react";
// import Image from "@/components/Image";
// import Icon from "@/components/Icon";

// type PhotoGeneratorProps = {
//     content?: string;
//     images?: any;
//     image?: any;
// };

// const PhotoGenerator = ({ content, images, image }: PhotoGeneratorProps) => {
//     const [activeId, setActiveId] = useState<string>("0");

//     return (
//         <div>
//             {content && (
//                 <div className="p-4 bg-n-2 rounded-xl text-body-1 font-semibold dark:bg-n-7">
//                     {content}
//                 </div>
//             )}
//             {images && (
//                 <div className="flex flex-wrap mt-2 -ml-2 mr-10 first:-mt-4 lg:-mr-2">
//                     {images.map((image: any) => (
//                         <div
//                             className={`relative w-[calc(50%-1rem)] mt-4 mx-2 aspect-square cursor-pointer after:absolute after:inset-0 after:border-2 after:border-n-7 after:rounded-3xl after:opacity-0 after:transition-opacity ${
//                                 activeId === image.id
//                                     ? "after:!opacity-100"
//                                     : ""
//                             }`}
//                             onClick={() => setActiveId(image.id)}
//                             key={image.id}
//                         >
//                             <Image
//                                 className="object-cover rounded-3xl"
//                                 src={image.image}
//                                 fill
//                                 alt=""
//                             />
//                             <div
//                                 className={`absolute right-4 bottom-4 flex justify-center items-center w-10 h-10 rounded-full bg-primary-3 opacity-0 transition-opacity ${
//                                     activeId === image.id ? "!opacity-100" : ""
//                                 }`}
//                             >
//                                 <Icon className="fill-n-1" name="check" />
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             )}
//             {image && (
//                 <div className="mt-6 first:mt-0">
//                     <Image
//                         className="w-full object-cover rounded-3xl"
//                         src={image.src}
//                         width={image.width}
//                         height={image.height}
//                         alt=""
//                     />
//                 </div>
//             )}
//         </div>
//     );
// };

// export default PhotoGenerator;
