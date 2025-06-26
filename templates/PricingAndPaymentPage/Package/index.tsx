"use client";

import { useState, useEffect } from "react";
import Icon from "@/components/Icon";
import Checkout from "../Checkout";
import { loadStripe } from "@stripe/stripe-js";
import { useSelector, useDispatch } from "react-redux";

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : Promise.reject(new Error("Stripe publishable key is missing"));

type PackageProps = {
  item: any;
  plan: string;
};

const Package = ({ item, plan }: PackageProps) => {
  const [visibleModal, setVisibleModal] = useState<boolean>(false);
  const user = useSelector((state: any) => state.user.data);

  const [loading, setLoading] = useState(false);

  const handleCheckout = async (plan: any) => {
    setLoading(true);
    const res = await fetch(
      // "http://localhost:5000/api/v1/subscription/create-checkout-session",
      `${process.env.NEXT_PUBLIC_API_URL}/subscription/create-checkout-session`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user?._id, plan }),
      }
    );
    const data = await res.json();
    setLoading(false);
    if (data?.data?.url) window.location.href = data?.data?.url;
  };

  return (
    <>
      <div>
        <div
          className={`relative text-center items-center justify-center border flex flex-col w-62 p-8 xl:px-6 lg:shrink-0 lg:w-[24rem] md:w-[18rem] dark:border-n-5 dark:bg-n-8 rounded-xl h-full`}
        >
          <div className="relative flex flex-col grow z-2">
            <div className="flex items-center mb-1">
              <div
                className={`items-center w-full text-h4 xl:text-h5 lg:text-h4 capitalize ${
                  item?.id === "standard"
                    ? "text-color-3"
                    : item?.id === "pro"
                    ? "text-primary-3"
                    : "text-n-7 dark:text-n-1"
                }`}
              >
                {item?.title}
              </div>
              {(user?.subscription?.plan_name === item?.title) && (
                <div className="ml-auto px-3 py-1 bg-black dark:bg-n-5 rounded-full text-small text-n-1 absolute -top-11 -right-10">
                  {/* Current Plan */}
                 { (user?.subscription?.plan_name === item?.title && user?.subscription?.status != 'expired') ? "Current Plan" : "Expired"}
                </div>
              )}
            </div>
            <div className="mb-6 text-base-1">{item?.description}</div>
            <div className="mb-2">
              <span className="relative -top-3.5 mr-1 text-h4 text-n-7 dark:text-n-2">
                $
              </span>
              <span className="text-h2">
                {plan === "month" ? item?.priceMonth : item?.priceYear}
              </span>
              <span className="ml-2 text-h4 text-n-4">/ mo</span>
            </div>
            {/* <div className="text-base-2 text-n-4">{item.note}</div> */}
            <div
              className={`grow space-y-4 mt-6 pt-6 border-t border-n-3 dark:border-n-6 ${
                item?.popular && "border-n-5 dark:border-n-4/25"
              }`}
            >
              <div className="flex base2">
                <Icon
                  className={`shrink-0 w-6 h-6 mr-3 ${
                    item.prompts?.disabled ? "fill-n-4/50" : "fill-[#0000FF] dark:fill-n-4/75"
                  }`}
                  name="check-circle"
                />
                {item.prompts} prompts per day
              </div>
              {/* <div className="flex base2">
                <Icon
                  className={`shrink-0 w-6 h-6 mr-3 ${
                    item.images?.disabled ? "fill-n-4/50" : "fill-[#0000FF] dark:fill-n-4/75"
                  }`}
                  name="check-circle"
                />
                {item.images} images per day
              </div> */}
              {/* {item?.details.map((x: any, index: number) => (
              <div className="flex base2" key={index}>
                <Icon
                  className={`shrink-0 w-6 h-6 mr-3 ${
                    x?.disabled ? "fill-n-4/50" : "fill-[#0000FF]"
                  }`}
                  name="check-circle"
                />
                {x}
              </div>
            ))} */}
            </div>
            {/* {item?.isSubscribed === false ? (
            <button
            onClick={() => setVisibleModal(true)}
            className={`bg-black p-2 rounded-full text-white w-full mt-8 text-sm`}
          >
            {item?.isSubscribed ? "" : "Select Plan"}
          </button>
          ) : ("")} */}

            {/* <button
            // className={`${
            //   item?.currentPlan && "opacity-50 pointer-events-none"
            // } ${item?.popular ? "btn-blue" : "btn-stroke-light"} w-full mt-8`}
            // onClick={() => setVisibleModal(true)}

            onClick={() => handleCheckout(
              { price: plan === "month" ? item?.priceMonth : item?.priceYear, 
                plan_name: item?.title,
                duration: plan
              }                
            )}
            className={`bg-black p-2 rounded-full text-white w-full mt-8 text-sm`}
          >
            Select Plan
          </button> */}

            {!user?.isSubscribed && (
              <button
                onClick={() =>
                  handleCheckout({
                    price:
                      plan === "month" ? item?.priceMonth : item?.priceYear,
                    plan_name: item?.title,
                    duration: plan,
                  })
                }
                className="bg-black hover:bg-n-6 p-2 rounded-full text-white w-full mt-8 text-sm"
              >
                Select Plan
              </button>
            )}
          </div>
        </div>
        {/* {visibleModal && (
          <Checkout visible={visibleModal} onClose={() => setVisibleModal(false)} />
      )} */}
      </div>
    </>
  );
};

export default Package;
