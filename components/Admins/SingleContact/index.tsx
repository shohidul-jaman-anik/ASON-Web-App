import React from "react";
import { Support } from "@/hooks/admin/type";
import { format } from "timeago.js";
import { BiLogoGmail } from "react-icons/bi";
import { Avatar } from "@nextui-org/react";

interface SingleContactDetailsProps {
  contact: Support | null;
  onClose: () => void;
}

const SingleContactDetails: React.FC<SingleContactDetailsProps> = ({
  contact,
  onClose,
}) => {
  if (!contact) return null;


  return (
    <div className="p-7">
      <div className="flex w-full items-center justify-between border-b dark:border-b-n-2/25 pb-3">
        <div className="flex items-center space-x-3">
          {/* <div className="h-9 w-9 rounded-md bg-slate-400 bg-[url('https://i.pravatar.cc/32')]"></div> */}
          <Avatar
                    isBordered
                    radius="md"
                    src='https://i.pravatar.cc/150?u=a04258a2462d826712d'
                    // src={contact?.profile ? contact?.profile : 'https://i.pravatar.cc/150?u=a04258a2462d826712d'}
                    className="w-10 h-10"
          />
          <div className="text-lg font-bold text-slate-700 dark:text-n-2">
            {contact?.firstName} {contact?.lastName}
          </div>
        </div>
        <div className="flex cursor-pointer items-center space-x-8 mr-14">
          {/* <button className="rounded-2xl border bg-neutral-100 px-3 py-1 text-xs font-semibold">
            Gmail
          </button> */}

          {/* <div className="bg-white inline-flex justify-center items-center text-gray-500 shadow-lg w-8 h-8 rounded-md hover:text-gray-800 hover:shadow-sm">
            <BiLogoGmail className="h-4 w-4" />
          </div> */}
          <div className="text-sm text-neutral-500 rounded-2xl border bg-neutral-100 dark:bg-n-7 dark:text-n-2 px-3 py-1 font-semibold">
            {format(contact?.createdAt)}
          </div>
        </div>
      </div>

      <div className="mt-4 mb-6">
        <div className="mb-3 text-xl font-bold">{contact?.subject}</div>
        <div className="text-sm text-neutral-600 dark:text-n-2">{contact?.message}</div>
      </div>
    </div>
  );
};

export default SingleContactDetails;
