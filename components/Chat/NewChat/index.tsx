import { useState } from "react";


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
    <div className="flex mt-64 max-h-950:mt-48 max-h-850:mt-40 md:mt-36" style={{ alignItems: "center", justifyContent: "center" }}>
      <img
        src="/favicon.png"
        height={200}
        width={150}
        className="mr-auto"
        style={{  marginLeft: "auto"}}
      />
    </div>
  );
};

export default NewChat;
