// for our making no remove ever:-
// import React from "react";

// const TypingIndicator: React.FC = () => {
//   return (
//     <div className="typing-indicator">
//       <div className="typing-circle"></div>
//       <div className="typing-circle"></div>
//       <div className="typing-circle"></div>
//       <div className="typing-shadow"></div>
//       <div className="typing-shadow"></div>
//       <div className="typing-shadow"></div>
//     </div>
//   );
// };

// export default TypingIndicator;



import React from "react";
import Lottie from "react-lottie-player";
import typingAnimation from "@/components/Animation/message-typing-dots.json";

const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-center justify-center w-36 h-36 p-0 m-0 -ml-12">
  <Lottie
    loop
    play
    animationData={typingAnimation}
    className="w-full h-full block"
  />
</div>

  );
};

export default TypingIndicator;

