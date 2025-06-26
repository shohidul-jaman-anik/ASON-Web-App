import { useState } from "react";
import { toast } from "react-hot-toast";
import {deleteSingleSession} from "../app/api/chat/deleteSingleSession";
import { useRouter } from "next/navigation";
import { RootReducerType, store } from "@/hooks/store";
import { clearMessages } from "@/hooks/chat/controller";

export const useDeleteSession = (refetch: () => void) => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    
    const handleDelete = async (model: string, objectId: string, hovereSessionId: string, chatSessionId:string) => {
        if (!objectId || !model) {
            toast.error("Invalid data to delete session");
            return;
        }

        setLoading(true);
        try {
            await deleteSingleSession(model, objectId);
            refetch();
            if(chatSessionId === hovereSessionId){
                store.dispatch(clearMessages());
                router.replace("/");
            }
            toast.success("Session deleted successfully");
        } catch (error: any) {
            toast.error(error.message || "Failed to delete session");
        } finally {
            setLoading(false);
        }
    };

    return { loading, handleDelete };
};


