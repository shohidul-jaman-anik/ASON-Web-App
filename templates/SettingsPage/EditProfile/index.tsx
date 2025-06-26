import { useEffect, useState } from "react";
import Image from "@/components/Image";
import Icon from "@/components/Icon";
import Field from "@/components/Field";
import {UserType} from "@/types/user";
import {useSelector} from "react-redux";
import Loading from "@/components/Loading";
type EditProfileProps = {
    handleUpdate: (data: UserType) => Promise<{success:boolean,error?:any}>;
};

const EditProfile = ({ handleUpdate }: EditProfileProps) => {
    const user = useSelector((state:any) => state.user.data);
    const [userForm, setUserForm] = useState<UserType>({
        username: "",
        location: "",
        description: "",
        profile:"/images/avatar.jpg",
        email: "",
        role: "",
        isProfileComplete: false,
        plan: "",
        paymentStatus: undefined,
        createdAt: "",
        updatedAt: "",
        __v: 0,
        resetPasswordExpires: "",
        resetPasswordOTP: "",
        _id: "",
    });
    const [loading, setLoading] = useState<boolean>(false);
    
    useEffect(() => {
        Object.keys(user).forEach((key) => {
            setUserForm((prev) => ({ ...prev, [key]: user[key] }));
        });
    }
    , [user]);
    

   
    const handleUpload = (e: any) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            
        }
    };

    const onSubmit = async(e: any) => {
        e.preventDefault();
        try {
            setLoading(true);
            const {success,error} =await handleUpdate(userForm);
            if(success){
                console.log("Success");
            }
            else{
                console.log("Error",error);
            }

        } catch (error) {
            console.log(error);
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <form className="" action="" onSubmit={onSubmit}>
            <div className="mb-12 text-h3 lg:mb-8">Edit profile</div>
            
           
            <Field
                className="mb-10 lg:mb-8"
                label="Name"
                placeholder="Username"
                icon="profile"
                value={userForm.username || ""} 
                onChange={(e: any) => setUserForm({...userForm, username: e.target.value})}
                required
                optional
            />
            <Field
                className="mb-10 lg:mb-8"
                label="Location"
                placeholder="Location"
                icon="map"
                // value={location}
                value={userForm.location || ""}
                onChange={(e: any) => setUserForm({...userForm, location: e.target.value})}
                required
                optional
            />
            <Field
                className="mb-10 lg:mb-8"
                label="Bio"
                placeholder="I.g. What is Synapse UI kit"
                note="Enter each message in a new line."
                value={userForm.description || ""}
                onChange={(e: any) => setUserForm({...userForm, description: e.target.value})}
                textarea
                required
            />
            <div className="flex">
                <button className="bg-black px-4 rounded-full text-white md:grow" type="submit" disabled={loading}>
                    {/* <span>Save change</span> */}
                    {loading ? <Loading /> : "Save change"}

                </button>
                <button className="btn-stroke ml-3" type="button">
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default EditProfile;
