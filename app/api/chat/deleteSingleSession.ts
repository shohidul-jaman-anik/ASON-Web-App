export const deleteSingleSession = async (model: string, objectId: string): Promise<void> => {

    const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/${model}/delete-single-response/${objectId}`;
    try {
        const response = await fetch(apiUrl, {
            method: "DELETE",
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || "Failed to delete the session");
        }

        console.log("Session deleted successfully");
    } catch (error) {
        console.error("Error deleting session:", error);
        throw error;
    }
};