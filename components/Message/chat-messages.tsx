import MDEditor from '@uiw/react-md-editor';
import { docco } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import remarkGfm from 'remark-gfm';

interface Message {
    body: string
    timestamp: string
    role: 'user' | 'bot'
  }
  
  interface ChatMessagesProps {
    messages: Message[]
  }
  
  export default function ChatMessages({ messages }: ChatMessagesProps) {
    
    return (
      <div className="max-w-[66.5rem] flex flex-col space-y-4 p-4 mx-auto px-10 md:px-5">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >

            {
              message.role === "user" && <div className="max-w-[90%] sm:max-w-[100%] rounded-2xl px-4 py-2 bg-n-2 text-gray-800">
                <p className="text-sm md:text-base">{message.body}</p>
              </div> || <div className="max-w-[90%] sm:max-w-[100%] rounded-2xl py-2">
                <MDEditor.Markdown remarkPlugins={[remarkGfm]}
              components={{
                h2({ children }) {
                  return (
                    <h2 className="font-bold text-xl mt-4 text-black">
                      {children}
                    </h2>
                  );
                },
                ul({ children }) {
                  return <ul className="list-disc ml-6 space-y-2">{children}</ul>;
                },
                ol({ children }) {
                  return <ol className="list-decimal ml-6 space-y-2">{children}</ol>;
                },
                li({ children }) {
                  return <li className="text-gray-700">{children}</li>;
                },
                table({ children }) {
                  return (
                    <div className="overflow-x-auto">
                      <table className="table-auto border-collapse border border-gray-300 w-full">
                        {children}
                      </table>
                    </div>
                  );
                },
                th({ children }) {
                  return (
                    <th className="border border-gray-300 px-4 py-2 bg-gray-200 text-left">
                      {children}
                    </th>
                  );
                },
                td({ children }) {
                  return (
                    <td className="border border-gray-300 px-4 py-2">{children}</td>
                  );
                },
              }} source={message.body} style={docco}/>
              </div>
            }



          </div>
        ))}
      </div>
    )
  }
  
  