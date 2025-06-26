"use client";

import { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";
import Layout from "@/components/Layout";
import Image from "@/components/Image";
import Select from "@/components/Select";
import ToggleTheme from "./ThemeSelector";
import Menu from "./Menu";
import EditProfile from "./EditProfile";
import Password from "./Password";
import Invoice from "./Invoice";
import Notifications from "./Notifications";
import ChatExport from "./ChatExport";
import Sessions from "./Sessions";
import Applications from "./Applications";
import Team from "./Team";
import DeleteAccount from "./DeleteAccount";
import DeleteAllChat from "./DeleteAllChat";

import { settings } from "@/constants/settings";
import {UserType} from "@/types/user";
import {useDispatch,useSelector} from "react-redux";
import {userController} from "@/hooks/user/controller";


const SettingsPage = ({userData}:{userData:UserType}) => {
    const [active, setActive] = useState<any>(settings[0]);
    const dispatch = useDispatch();

    useEffect(() => {
        if(userData)
            dispatch(userController.actions.setUserProfile(userData));
    }, [userData,dispatch]);

    const updateUserProfile = async (data: UserType) => {
        // console.log(data)
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/update-user/${data?._id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });
            const responseData = await response.json();
            console.log(responseData);
            if (response.ok) {
                dispatch(userController.actions.updateProfile(responseData));
                return { success: true };
            }
            return { success: false };
        }
        catch (error) {
            console.log(error);
            return { success: false , error};
    
        }
    };




   

    const isTablet = useMediaQuery({
        query: "(max-width: 1023px)",
    });

    return (
        <Layout>
            <div className="bg-n-1 dark:bg-n-6 md:py-5">
            <div className="relative shrink-0 w-full h-64 max-h-950:h-48 max-h-850:h-40 lg:h-[12.5rem] md:h-32 dark:border-n-5 dark:bg-n-8">
                <Image
                    className="object-cover md:hidden block"
                    src="/images/bg-8.jpg"
                    fill
                    alt=""
                />
            </div>
            <div className="relative -mt-[4.75rem] md:-mt-0 lg:-mt-[9rem] px-10 pb-10 md:px-0 md:pb-0">
                <div className="flex lg:block lg:px-10 lg:py-12 md:px-5 md:py-8 md:border-0 md:rounded-none border border-n-3 rounded-[1.25rem] bg-n-2 dark:border-n-5 dark:bg-n-8">
                    <div className="shrink-0 w-[22.5rem] p-12 pt-20 border-r border-n-3 xl:w-[17rem] xl:py-12 xl:px-8 lg:w-full lg:p-0 lg:border-r-0 dark:border-n-5">
                        <Select
                            className="hidden mb-8 lg:block"
                            items={settings}
                            value={active}
                            onChange={setActive}
                        />
                        <Menu
                            value={active}
                            setValue={setActive}
                            buttons={settings}
                        />
                    </div>
                    <div className="grow pt-20 px-12 pb-12 xl:pt-12 xl:px-10 lg:p-0">
                        <div className="max-w-[43rem] mx-auto">
                            {/* {active?.id === "edit-profile" && <EditProfile handleUpdate={updateUserProfile}/>} */}
                            {active?.id === "password" && <Password _id={userData?._id} />}
                            {/* {active?.id === "notifications" && <Notifications />}
                            {active?.id === "chat-export" && <ChatExport />} */}
                            {active?.id === "sessions" && <Sessions />}
                            {/* {active?.id === "invoice" && <Invoice invoiceUrl='https://invoice.stripe.com/i/acct_1MlI9pAP2f3pNlGa/test_YWNjdF8xTWxJOXBBUDJmM3BObEdhLF9TMUhBNXdzZkFjeHF4VmpCUnhIaldkNXpMRDhZSU9GLDEzNTUyMTk2OA02006ixkRxhy?s=db' />} */}
                            {/* {active?.id === "applications" && <Applications />} */}
                            {active?.id === "delete-all-chat" && <DeleteAllChat _id={userData?._id}/>}
                            {active?.id === "team" && <Team />}
                            {active?.id === "toggle-theme" && <ToggleTheme />}
                            {active?.id === "delete-account" && (
                                <DeleteAccount _id={userData?._id} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </Layout>
    );
};

export default SettingsPage;
