// FInal code Pre no delete ever:-
// import { useState } from "react";
// import MDEditor from "@uiw/react-md-editor";
// import {
//   docco,
//   dark,
//   dracula,
// } from "react-syntax-highlighter/dist/esm/styles/hljs";
// import remarkGfm from "remark-gfm";
// import { MarkdownChats } from "./markdown-chats";
// import Head from "../Chat/Head";
// import Link from "next/link";
// import { extractDomain } from "@/utils/extractDomain";
// import Image from "@/components/Image";
// import FaviconImages from "./favicon-images";
// import TypingIndicator from "./typing-indicator";
// // import Image from "next/image";

// interface SearchResult {
//   title: string;
//   link: string;
//   snippet: string;
//   position: number;
// }

// interface Message {
//   prompt?: string;
//   reply?: string;
//   err?: string;
//   search_results?: SearchResult[];
// }

// interface ChatMessagesProps {
//   messages: Message[];
//   isTyping?: boolean;
// }

// export default function ChatMessages({
//   messages,
//   isTyping,
// }: ChatMessagesProps) {
//   return (
//     <div className="max-w-[66.5rem] flex flex-col space-y-4 p-4 mx-auto px-10 md:px-5 mb-14">
//       {messages.map((message, index) => (
//         <div key={index}>
//           {message?.prompt && (
//             <div className="flex justify-end max-w-[90%] sm:max-w-[100%] my-2">
//               <p className="w-fit text-sm md:text-base bg-n-2 text-gray-800 px-4 py-2 rounded-2xl">
//                 {message?.prompt}
//               </p>
//             </div>
//           )}
//           {index === messages?.length - 1 && isTyping && (<TypingIndicator />)}
//           {(message?.reply || message?.err) && (
//             <div className="max-w-[90%] sm:max-w-[100%] rounded-2xl py-3">
//               <div className="flex-row justify-start pb-2">
//                 <MDEditor.Markdown
//                   remarkPlugins={[remarkGfm]}
//                   components={MarkdownChats}
//                   source={message?.reply}
//                   style={dracula}
//                 />
//                 {message?.err && (
//                   <div className="text-red-500 normal-case text-sm">
//                     {message?.err}
//                   </div>
//                 )}
//               </div>
//               {message?.search_results && message?.search_results?.length > 0 && (
//                 <div className="mt-4">
//                   <ul className="space-y-3">
//                     {message?.search_results.map(
//                       (result: any, index: number) => (
//                         // last:hidden
//                         <li
//                           key={index}
//                           className="border-l-4 border-[#E4E5E5] px-3 py-1"
//                         >
//                           <div className="flex justify-start align-center gap-2 mb-1">
//                             <FaviconImages url={result?.link} />
//                             <p className="text-sm md:text-base text-black">
//                               {extractDomain(result?.link)}
//                             </p>
//                           </div>
//                           <Link
//                             href={result?.link}
//                             className="text-blue-600 hover:text-blue-700 transition-colors"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                           >
//                             {result?.title}
//                           </Link>
//                           <p className="text-sm md:text-base line-clamp-1 text-gray-800 mt-1">
//                             {result?.snippet}
//                           </p>
//                         </li>
//                       )
//                     )}
//                   </ul>
//                 </div>
//               )}
//               <Head text={message?.reply || ""} />
//             </div>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }








// Running 100000% code:-
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import DOMPurify from "dompurify";
import { CodeBlock } from "./code-block";
import Head from "../Chat/Head";
import Link from "next/link";
import { extractDomain } from "@/utils/extractDomain";
import FaviconImages from "./favicon-images";
import TypingIndicator from "./typing-indicator";

interface SearchResult {
  title: string;
  link: string;
  snippet: string;
  position: number;
}

interface Message {
  prompt?: string;
  reply?: string;
  err?: string;
  search_results?: SearchResult[];
}

interface ChatMessagesProps {
  messages: Message[];
  isTyping?: boolean;
}

export default function ChatMessages({
  messages,
  isTyping,
}: ChatMessagesProps) {
  return (
    <div className="w-[93%] flex flex-col mx-auto mb-14 max-w-[66.5rem] px-10 space-y-4 p-4 md:p-0">
      {messages.map((message, index) => {
        const cleanReply = DOMPurify.sanitize((message?.reply || "").trim());

        return (
          <div key={index} className="mx-4 md:!mx-0">
            {message?.prompt && (
              <div className="flex justify-end max-w-[90%] lg:max-w-[100%] my-2">
                {/* break-words whitespace-pre-wrap */}
                <div className="max-w-fit w-[75%] text-sm md:text-base bg-n-2 dark:!bg-[#303030] text-gray-800 dark:text-n-2 px-4 py-3 rounded-2xl">
                  {message?.prompt.trim()}
                </div>
              </div>
            )}

            {index === messages?.length - 1 && isTyping && <TypingIndicator key="typing" />}

            {(message?.reply || message?.err) && (
              <div className="max-w-[90%] lg:max-w-[100%] rounded-2xl py-3">
                <div className="ai-message flex-row justify-start">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      code: ({
                        inline,
                        className = "",
                        children,
                        ...props
                      }: React.HTMLAttributes<HTMLElement> & {
                        inline?: boolean;
                      }) => {
                        const match = /language-(\w+)/.exec(className);

                        return !inline && match ? (
                          <CodeBlock
                            language={match[1]}
                            value={String(children).trim()}
                            {...props}
                          />
                        ) : (
                          <code className={className} {...props}>
                            {String(children)}
                          </code>
                        );
                      },
                    }}
                  >
                    {cleanReply}
                  </ReactMarkdown>

                  {message?.err && (
                    <div className="text-red-500 normal-case text-sm">
                      {message?.err}
                    </div>
                  )}
                </div>

                {/* {message?.search_results &&
                  message?.search_results.length > 0 && (
                    <div className="mt-4 pt-2">
                      <ul className="space-y-3">
                        {message?.search_results.map((result, index) => (
                          <li
                            key={index}
                            className="border-l-4 border-[#E4E5E5] px-3 py-1"
                          >
                            <div className="flex justify-start align-center gap-2 mb-1">
                              <FaviconImages url={result?.link} />
                              <p className="text-sm md:text-base text-n-7 dark:text-n-3">
                                {extractDomain(result?.link)}
                              </p>
                            </div>
                            <Link
                              href={result?.link}
                              className="text-blue-600 dark:text-[#8AB4F8] dark:hover:text-[#0099FF] hover:text-blue-800 transition-colors"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {result?.title}
                            </Link>
                            <p className="text-sm md:text-base line-clamp-1 text-gray-800 dark:text-n-2/75 mt-1">
                              {result?.snippet}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )} */}
                <Head text={message?.reply || ""} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
