"use client";
import type { NextPage } from "next";
import SettingsPage from "@/templates/SettingsPage";
import { useSelector } from "react-redux";
import Layout from "@/components/Layout";

const Settings: NextPage = () => {
    const user = useSelector((state: any) => state.user.data);
    // console.log(user);
    return (<SettingsPage userData={user}/>);
};

export default Settings;
