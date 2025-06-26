// import { useState } from "react";
// import axios from "axios";
// import Field from "@/components/Field";
// import Icon from "@/components/Icon";
// import { toast } from "react-hot-toast";
// import { RootReducerType } from "@/hooks/store";
// import { useSelector } from "react-redux";
// import fetchChatHistory from "app/api/chat/fetchChatHistory";

// type DeleteAccountProps = {
//   _id: string;
// };

// const DeleteAllChat = ({ _id }: DeleteAccountProps) => {
//   const currChat = useSelector((e: RootReducerType) => e?.ui?.currChat);
//   const {
//       data: aiSessions,
//       isLoading,
//       error,
//       refetch,
//     } = fetchChatHistory(_id, currChat);

//     console.log(aiSessions,"try fdsafsd")


//     const handleSubmit = async () => {
//       if (!aiSessions || aiSessions.length === 0) {
//         toast.error("No chat history available to delete.");
//         return;
//       }
    
//       try {
//         await axios.delete(
//           `${process.env.NEXT_PUBLIC_API_URL}/groq/delete-all-response-from-db/${_id}`
//         );
//         toast.success("All chat history deleted successfully!");
//       } catch (error) {
//         console.error("Delete Error:", error);
//         toast.error("Error deleting all chat history. Please try again.");
//       }
//     };
         


//   return (
//     <div>
//       <div>
//           <div className="mb-12 pb-12 border-b border-n-3 text-h3 lg:mb-8 lg:pb-8 dark:border-n-5">
//           Clear your chat history - are you sure?
//           </div>
//           <div className="mb-12 text-base-1 text-n-4 dark:text-n-2/75 lg:mb-8">
//             Warning: This action will permanently delete all of your chat history. Once deleted, your messages cannot be recovered. Are you sure you want to proceed?
//           </div>
//           {/* <Field
//                 className="mb-8"
//                 label="Your password"
//                 note="Minimum 12 characters"
//                 placeholder="Password"
//                 type="password"
//                 icon="lock-1"
//                 value={password}
//                 onChange={(e: any) => setPassword(e.target.value)}
//                 required
//             /> */}
//           <div className="flex">
//             <button onClick={handleSubmit} className="btn-red dark:shadow-md md:grow">
//               <span>Delete all</span>
//               <Icon name="trash-1" />
//             </button>
//             {/* <button className="btn-stroke dark:hover:text-n-2 ml-3">Cancel</button> */}
//           </div>
//         </div>
//     </div>
//   );
// };

// export default DeleteAllChat;




















import { useState } from "react";
import axios from "axios";
import Field from "@/components/Field";
import Icon from "@/components/Icon";
import { toast } from "react-hot-toast";
import { RootReducerType } from "@/hooks/store";
import { useSelector } from "react-redux";
import fetchChatHistory from "app/api/chat/fetchChatHistory";

type DeleteAccountProps = {
  _id: string;
};

const DeleteAllChat = ({ _id }: DeleteAccountProps) => {
  const currChat = useSelector((e: RootReducerType) => e?.ui?.currChat);
  const {
      data: aiSessions,
      isLoading,
      error,
      refetch,
    } = fetchChatHistory(_id, "groq");


    const handleSubmit = async () => {
      if (!aiSessions || aiSessions.length === 0) {
        toast.error("No chat history available to delete.");
        return;
      }
    
      try {
        await axios.delete(
          `${process.env.NEXT_PUBLIC_API_URL}/groq/delete-all-response-from-db/${_id}`
        );
        toast.success("All chat history deleted successfully!");
        refetch();
      } catch (error) {
        console.error("Delete Error:", error);
        toast.error("Error deleting all chat history. Please try again.");
      }
    };         


  return (
    <div>
      <div>
          <div className="mb-12 pb-12 border-b border-n-3 text-h4 md:text-3xl md:mb-2 md:pb-4 lg:mb-8 lg:pb-8 dark:border-n-5">
          Clear your chat history - are you sure?
          </div>
          <div className="mb-12 text-base-1 text-n-4 dark:text-n-2/75 lg:mb-8">
            Warning: This action will permanently delete all of your chat history. Once deleted, your messages cannot be recovered. Are you sure you want to proceed?
          </div>
          {/* <Field
                className="mb-8"
                label="Your password"
                note="Minimum 12 characters"
                placeholder="Password"
                type="password"
                icon="lock-1"
                value={password}
                onChange={(e: any) => setPassword(e.target.value)}
                required
            /> */}
          <div className="flex">
            <button onClick={handleSubmit} className="btn-red dark:shadow-md md:grow">
              <span>Delete all</span>
              <Icon name="trash-1" />
            </button>
            {/* <button className="btn-stroke dark:hover:text-n-2 ml-3">Cancel</button> */}
          </div>
        </div>
    </div>
  );
};

export default DeleteAllChat;
