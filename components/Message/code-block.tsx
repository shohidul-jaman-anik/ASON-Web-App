import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
// import { tomorrow } from "react-syntax-highlighter/dist/esm/styles/prism";
import { tomorrow, twilight, vscDarkPlus, nightOwl } from "react-syntax-highlighter/dist/cjs/styles/prism";


import { IoMdCheckmark } from "react-icons/io";
import { LuCopy } from "react-icons/lu";

interface CodeBlockProps {
  language: string;
  value: string;
}

export const CodeBlock = ({ language, value }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const customStyle = {
    lineHeight: "1.5",
    backgroundColor: "#000000",
    padding: "20px",
    fontSize: "16px",
  };

  return (
    <div className="code-block bg-[#1E1E1E] rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 bg-[#282C34]">
        <span className="text-white text-sm">{language}</span>
        <button onClick={handleCopy} className="text-white text-sm flex items-center gap-2">
          {copied ? (
            <>
              <IoMdCheckmark className="w-4 h-4 text-green-400" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <LuCopy className="w-4 h-4 text-gray-300" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <SyntaxHighlighter language={language} style={nightOwl} 
      customStyle={customStyle}
      // showLineNumbers
      >
        {value}
      </SyntaxHighlighter>
    </div>
  );
};

