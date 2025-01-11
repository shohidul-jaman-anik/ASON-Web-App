export type UserType = {
    _id: string;
    email: string;
    role: string;
    profile: string;
    isProfileComplete: boolean;
    plan: string;
    paymentStatus: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
    resetPasswordExpires: string;
    resetPasswordOTP: string;
    username: string;
    location: string;
    description: string;
    
    };

export type UseStatusType = {
    isLoading: boolean;
    data: UserType;
};