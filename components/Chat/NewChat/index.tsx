import { useState } from "react";
import Image from "next/image";


type NewChatProps = {};

const NewChat = ({ }: NewChatProps) => {
  const [type, setType] = useState<"super" | "high" | "medium" | "low">("high");

  const typeTasks = [
    {
      title: "Super",
      active: type === "super",
      onClick: () => setType("super"),
    },
    {
      title: "High",
      active: type === "high",
      onClick: () => setType("high"),
    },
    {
      title: "Medium",
      active: type === "medium",
      onClick: () => setType("medium"),
    },
    {
      title: "Low",
      active: type === "low",
      onClick: () => setType("low"),
    },
  ];
  return (
    // max-h-950:mt-48
    <div className="flex max-h-950:mt-64 max-h-850:mt-40 md:mt-36" style={{ alignItems: "center", justifyContent: "center" }}>
      {/* light mode logo */}
      <Image
        src="/favicon.png"
        height={200}
        width={150}
        className="mr-auto dark:hidden block"
        style={{marginLeft: "auto"}}
        alt="Chat Logo"
      />
       {/* Dark Mood logo */}
      <Image
        src="/white-logo-1.png"
        height={200}
        width={150}
        className="mr-auto hidden dark:block"
        style={{marginLeft: "auto"}}
        alt="Chat Logo"
      />
    </div>
  );
};

export default NewChat;
