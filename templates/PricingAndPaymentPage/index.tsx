"use client";

import { useState } from "react";
import Layout from "@/components/Layout";
import Package from "./Package";

import { price } from "@/mocks/price";
import { useSelector } from "react-redux";

const CreateChatBotPage = () => {
    const [plan, setPan] = useState<"monthly" | "anualy">("monthly");
    const user = useSelector((state: any) => state.user.data);

    const typeTasks = [
        {
            title: "Monthly",
            active: plan === "monthly",
            onClick: () => setPan("monthly"),
        },
        {
            title: "Anualy (-20%)",
            active: plan === "anualy",
            onClick: () => setPan("anualy"),
        },
    ];

    return (
        <Layout>
            <div className="mb-15 text-center xl:mb-8">
                <h1 className=" text-foreground text-4xl text-center py-10 font-bold">
                    Pricing Plans
                </h1>

            </div>
            {/* <Package item={x} plan={plan} key={x.id} /> */}
            <div className="flex justify-center gap-4">
                {price.map((x) => (
                    <Package item={x} plan={plan} key={x.id} />
                ))}
            </div>
        </Layout>
    );
};

export default CreateChatBotPage;
