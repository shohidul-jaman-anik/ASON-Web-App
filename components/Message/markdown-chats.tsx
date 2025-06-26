// Final:-
// import React from "react";

// export const MarkdownChats = {
//   h1({ children }: React.HTMLAttributes<HTMLHeadingElement>) {
//     return (
//       <h1 className="font-extrabold text-2xl mt-4 mb-2 text-black">
//         {children}
//       </h1>
//     );
//   },
//   h2({ children }: React.HTMLAttributes<HTMLHeadingElement>) {
//     return (
//       <h2 className="font-bold text-xl mt-4 mb-2 text-black">
//         {children}
//       </h2>
//     );
//   },
//   h3({ children }: React.HTMLAttributes<HTMLHeadingElement>) {
//     return (
//       <h3 className="font-semibold text-lg mt-3 mb-2 text-gray-800">
//         {children}
//       </h3>
//     );
//   },
//   ul({ children }: React.HTMLAttributes<HTMLUListElement>) {
//     return (
//       <ul className="list-disc ml-6 space-y-2 text-gray-700">{children}</ul>
//     );
//   },
//   ol({ children }: React.HTMLAttributes<HTMLOListElement>) {
//     return (
//       <ol className="list-decimal ml-6 space-y-2 text-gray-800">{children}</ol>
//     );
//   },
//   li({ children }: React.HTMLAttributes<HTMLLIElement>) {
//     return <li className="text-gray-800">{children}</li>;
//   },
//   blockquote({ children }: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) {
//     return (
//       <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 bg-blue-50 py-2 px-3 rounded-md">
//         {children}
//       </blockquote>
//     );
//   },
//   table({ children }: React.TableHTMLAttributes<HTMLTableElement>) {
//     return (
//       <div className="overflow-x-auto my-4">
//         <table className="table-auto border-collapse border border-gray-300 w-full text-gray-800">
//           {children}
//         </table>
//       </div>
//     );
//   },
//   th({ children }: React.ThHTMLAttributes<HTMLTableCellElement>) {
//     return (
//       <th className="border border-gray-300 px-4 py-2 bg-gray-200 text-left font-bold">
//         {children}
//       </th>
//     );
//   },
//   td({ children }: React.TdHTMLAttributes<HTMLTableCellElement>) {
//     return (
//       <td className="border border-gray-300 px-4 py-2">{children}</td>
//     );
//   },
//   code({ children }: React.HTMLAttributes<HTMLElement>) {
//     return (
//       <code className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md font-mono text-sm">
//         {children}
//       </code>
//     );
//   },
//   pre({ children }: React.HTMLAttributes<HTMLPreElement>) {
//     return (
//       <pre className="bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
//         <code className="text-sm">{children}</code>
//       </pre>
//     );
//   },
//   p({ children }: React.HTMLAttributes<HTMLParagraphElement>) {
//     return <p className="text-black my-2 leading-relaxed">{children}</p>;
//   },
//   hr(_: React.HTMLAttributes<HTMLHRElement>) {
//     return <hr className="my-4 border-gray-300" />;
//   },
//   strong({ children }: React.HTMLAttributes<HTMLElement>) {
//     return <strong className="font-semibold">{children}</strong>;
//   },
//   em({ children }: React.HTMLAttributes<HTMLElement>) {
//     return <em className="italic">{children}</em>;
//   },
//   del({ children }: React.HTMLAttributes<HTMLElement>) {
//     return <del className="line-through text-red-500">{children}</del>;
//   },
//   a({ href, children }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
//     return (
//       <a
//         href={href}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="text-blue-500 underline hover:text-blue-700"
//       >
//         {children}
//       </a>
//     );
//   },
// };










// chatgpt:-
import React from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dracula } from "react-syntax-highlighter/dist/esm/styles/prism";

export const MarkdownChats = {
  h1({ children }: React.HTMLAttributes<HTMLHeadingElement>) {
    return (
      <h1 className="text-3xl font-extrabold mt-6 mb-3 text-black leading-tight">
        {children}
      </h1>
    );
  },
  h2({ children }: React.HTMLAttributes<HTMLHeadingElement>) {
    return (
      <h2 className="text-2xl font-bold mt-5 mb-3 text-gray-900">
        {children}
      </h2>
    );
  },
  h3({ children }: React.HTMLAttributes<HTMLHeadingElement>) {
    return (
      <h3 className="text-xl font-semibold mt-4 mb-2 text-gray-800">
        {children}
      </h3>
    );
  },  
  ul({ children }: React.HTMLAttributes<HTMLUListElement>) {
    return (
      <ul className="list-disc ml-6 space-y-2 text-gray-700 pl-4">{children}</ul>
    );
  },
  ol({ children }: React.HTMLAttributes<HTMLOListElement>) {
    return (
      <ol className="list-decimal ml-6 space-y-2 text-gray-800 pl-4">{children}</ol>
    );
  },
  li({ children }: React.HTMLAttributes<HTMLLIElement>) {
    return <li className="text-gray-800 leading-relaxed">{children}</li>;
  },  
  blockquote({ children }: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) {
    return (
      <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 bg-blue-50 py-2 px-3 rounded-md">
        {children}
      </blockquote>
    );
  },  
  table({ children }: React.TableHTMLAttributes<HTMLTableElement>) {
    return (
      <div className="overflow-x-auto my-4">
        <table className="w-full border border-gray-300 text-left text-sm bg-white rounded-lg">
          {children}
        </table>
      </div>
    );
  },
  th({ children }: React.ThHTMLAttributes<HTMLTableCellElement>) {
    return (
      <th className="border border-gray-300 px-4 py-2 bg-gray-200 font-semibold text-gray-900">
        {children}
      </th>
    );
  },
  td({ children }: React.TdHTMLAttributes<HTMLTableCellElement>) {
    return (
      <td className="border border-gray-300 px-4 py-2 text-gray-800">
        {children}
      </td>
    );
  },  
  code({ children }: React.HTMLAttributes<HTMLElement>) {
    return (
      <code className="bg-gray-200 text-gray-800 px-2 py-1 rounded-md font-mono text-sm">
        {children}
      </code>
    );
  },
  pre({ children }: React.HTMLAttributes<HTMLPreElement>) {
    return (
      <div className="relative bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto">
        <SyntaxHighlighter language="javascript" style={dracula}>
          {String(children).replace(/\n$/, "")}
        </SyntaxHighlighter>
      </div>
    );
  },  
  p({ children }: React.HTMLAttributes<HTMLParagraphElement>) {
    return <p className="text-gray-800 my-4 leading-relaxed">{children}</p>;
  },
  hr(_: React.HTMLAttributes<HTMLHRElement>) {
    return <hr className="my-6 border-gray-300" />;
  },
  a({ href, children }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 underline hover:text-blue-700"
      >
        {children}
      </a>
    );
  },
  strong({ children }: React.HTMLAttributes<HTMLElement>) {
    return <strong className="font-semibold text-black">{children}</strong>;
  },
  em({ children }: React.HTMLAttributes<HTMLElement>) {
    return <em className="italic text-gray-700">{children}</em>;
  },
  del({ children }: React.HTMLAttributes<HTMLElement>) {
    return <del className="line-through text-red-500">{children}</del>;
  },  
};





// groK:-
// import React from "react";

// export const MarkdownChats = {
//   // Heading 1: Bold, large, with a subtle bottom border
//   h1({ children }: React.HTMLAttributes<HTMLHeadingElement>) {
//     return (
//       <h1 className="font-extrabold text-3xl mt-6 mb-3 text-gray-900 border-b-2 border-gray-200 pb-1">
//         {children}
//       </h1>
//     );
//   },
//   // Heading 2: Slightly smaller, with a modern feel
//   h2({ children }: React.HTMLAttributes<HTMLHeadingElement>) {
//     return (
//       <h2 className="font-bold text-2xl mt-5 mb-2 text-gray-800">
//         {children}
//       </h2>
//     );
//   },
//   // Heading 3: Clean and subtle for sub-sections
//   h3({ children }: React.HTMLAttributes<HTMLHeadingElement>) {
//     return (
//       <h3 className="font-semibold text-xl mt-4 mb-2 text-gray-700">
//         {children}
//       </h3>
//     );
//   },
//   // Unordered List: Modern bullet points with hover effect
//   ul({ children }: React.HTMLAttributes<HTMLUListElement>) {
//     return (
//       <ul className="list-disc ml-6 space-y-2 text-gray-700">
//         {children}
//       </ul>
//     );
//   },
//   // Ordered List: Crisp numbering with spacing
//   ol({ children }: React.HTMLAttributes<HTMLOListElement>) {
//     return (
//       <ol className="list-decimal ml-6 space-y-2 text-gray-800">
//         {children}
//       </ol>
//     );
//   },
//   // List Item: Consistent and readable
//   li({ children }: React.HTMLAttributes<HTMLLIElement>) {
//     return (
//       <li className="text-gray-800 leading-relaxed hover:text-gray-900 transition-colors">
//         {children}
//       </li>
//     );
//   },
//   // Blockquote: Standout with a modern card-like design
//   blockquote({ children }: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) {
//     return (
//       <blockquote className="border-l-4 border-blue-600 pl-4 py-3 my-4 bg-gray-50 text-gray-700 italic rounded-r-lg shadow-sm">
//         {children}
//       </blockquote>
//     );
//   },
//   // Table: Clean, modern, and responsive
//   table({ children }: React.TableHTMLAttributes<HTMLTableElement>) {
//     return (
//       <div className="overflow-x-auto my-6">
//         <table className="min-w-full border-collapse bg-white shadow-md rounded-lg overflow-hidden">
//           {children}
//         </table>
//       </div>
//     );
//   },
//   // Table Header: Bold and distinct
//   th({ children }: React.ThHTMLAttributes<HTMLTableCellElement>) {
//     return (
//       <th className="border-b border-gray-200 px-6 py-3 bg-gray-100 text-left font-semibold text-gray-800">
//         {children}
//       </th>
//     );
//   },
//   // Table Data: Clean and padded
//   td({ children }: React.TdHTMLAttributes<HTMLTableCellElement>) {
//     return (
//       <td className="border-b border-gray-200 px-6 py-3 text-gray-700">
//         {children}
//       </td>
//     );
//   },
//   // Inline Code: Subtle and sleek
//   code({ children }: React.HTMLAttributes<HTMLElement>) {
//     return (
//       <code className="bg-gray-100 text-gray-800 px-2 py-1 rounded-md font-mono text-sm border border-gray-200">
//         {children}
//       </code>
//     );
//   },
//   // Code Block: Modern dark theme with scroll
//   pre({ children }: React.HTMLAttributes<HTMLPreElement>) {
//     return (
//       <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg my-4 overflow-x-auto shadow-inner">
//         <code className="text-sm font-mono">{children}</code>
//       </pre>
//     );
//   },
//   // Paragraph: Comfortable spacing and readability
//   p({ children }: React.HTMLAttributes<HTMLParagraphElement>) {
//     return (
//       <p className="text-gray-800 my-3 leading-relaxed text-base">
//         {children}
//       </p>
//     );
//   },
//   // Horizontal Rule: Subtle divider
//   hr(_: React.HTMLAttributes<HTMLHRElement>) {
//     return <hr className="my-6 border-gray-200" />;
//   },
//   // Bold Text: Strong and clear
//   strong({ children }: React.HTMLAttributes<HTMLElement>) {
//     return <strong className="font-bold text-gray-900">{children}</strong>;
//   },
//   // Italic Text: Soft and elegant
//   em({ children }: React.HTMLAttributes<HTMLElement>) {
//     return <em className="italic text-gray-700">{children}</em>;
//   },
//   // Strikethrough: Clear and noticeable
//   del({ children }: React.HTMLAttributes<HTMLElement>) {
//     return <del className="line-through text-gray-500">{children}</del>;
//   },
//   // Link: Interactive and vibrant
//   a({ href, children }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
//     return (
//       <a
//         href={href}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="text-blue-600 underline hover:text-blue-800 transition-colors duration-200"
//       >
//         {children}
//       </a>
//     );
//   },
// };