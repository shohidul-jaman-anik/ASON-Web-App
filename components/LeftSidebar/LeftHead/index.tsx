import { useContext } from "react";
import MenuСhat from "@/components/MenuСhat";
import Dropdown from "@/components/Dropdown";
import Icon from "@/components/Icon";
import { useDeleteSession } from "@/hooks/useDeleteSession";


type HeadProps = {
    objectId?:string;
    model?:string;
    chatSessionId?:string;
    hovereSessionId?:string;
    refetch: () => void;
};

const LeftHead = ({objectId, model, chatSessionId, hovereSessionId, refetch}: HeadProps) => {
    const { loading, handleDelete } = useDeleteSession(refetch);

    const options = [
        // {
        //     title: "Copy link",
        //     icon: "link",
        //     onClick: () => copyToClipboard("text"),
        // },
        // {
        //     title: "Edit",
        //     icon: "edit",
        //     onClick: () => console.log("Edit"),
        // },
        // {
        //     title: "Duplicate",
        //     icon: "duplicate",
        //     onClick: () => console.log("Duplicate"),
        // },
        // {
        //     title: "Export as doc",
        //     icon: "export",
        //     onClick: () => console.log("Export as doc"),
        // },
        {
            // title: "Delete",
            title: loading ? "Deleting..." : "Delete",
            icon: "trash",
            // color: "#FF6C3E",
            onClick: () => {
                if (model && objectId && chatSessionId && hovereSessionId) {
                    handleDelete(model, objectId, chatSessionId, hovereSessionId);
                }
            },
        },
    ];

    return (
        <div className="absolute right-2 z-50 flex w-fit mt-0">
            <Dropdown 
            className="right-0"
            // leftStyle="invisible opacity-0 transition-all group-hover:visible group-hover:opacity-100 sm:visible sm:opacity-100" 
            items={options} 
            />
        </div>
    );
};

export default LeftHead;
