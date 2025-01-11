export const getUserData = async (email:string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/user/${email}`);
    const data = await response.json();
    return data;
};