import { useState } from "react";
import { toast } from "react-hot-toast";
import deleteSingleSession from "../app/api/chat/deleteSingleSession";

export const useDeleteSession = () => {
    const [loading, setLoading] = useState(false);

    const handleDelete = async (model, objectId) => {
        if (!objectId || !model) {
            toast.error("Invalid data to delete session");
            return;
        }

        setLoading(true);
        try {
            await deleteSingleSession(model, objectId);
            toast.success("Session deleted successfully");
        } catch (error) {
            toast.error(error.message || "Failed to delete session");
        } finally {
            setLoading(false);
        }
    };

    return { loading, handleDelete };
};