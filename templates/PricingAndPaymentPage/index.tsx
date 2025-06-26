"use client";

import { useState } from "react";
import Layout from "@/components/Layout";
import Package from "./Package";

import { price } from "@/mocks/price";
import { useSelector } from "react-redux";

const PricingAndPaymentPage = () => {
    const [plan, setPan] = useState<"month" | "year">("month");
    const user = useSelector((state: any) => state.user.data);

    const typeTasks = [
        {
            title: "Monthly",
            active: plan === "month",
            onClick: () => setPan("month"),
        },
        {
            title: "Yearly (-20%)",
            active: plan === "year",
            onClick: () => setPan("year"),
        },
    ];

    return (
        <Layout>
            <div className="mb-10 text-center xl:mb-8 pt-22 pb-5">
                <h1 className="text-n-7 dark:text-n-2 text-4xl md:text-2xl text-center font-bold">
                    Pricing Plans
                </h1>
                <p className="text-n-7 dark:text-n-2 text-md text-center pt-6 font-semibold">
                The free plan is limited to 10 prompts per day
                </p>

            </div>
            {/* <Package item={x} plan={plan} key={x.id} /> */}
            <div className="flex flex-wrap gap-4 justify-center mx-4">
                {price.map((x) => (
                    <Package item={x} plan={plan} key={x?.id} />
                ))}
            </div>
        </Layout>
    );
};

export default PricingAndPaymentPage;
