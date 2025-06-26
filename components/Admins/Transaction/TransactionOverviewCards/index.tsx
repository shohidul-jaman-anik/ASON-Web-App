"use client";

import React from "react";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaSpinner,
  FaMoneyCheckAlt,
} from "react-icons/fa";

interface CardData {
  title: string;
  value: string;
  icon: React.ElementType; // use ElementType to pass icon components
  color: string;
  bg: string;
}

const cards: CardData[] = [
  {
    title: "Total Transactions",
    value: "$45,230",
    icon: FaMoneyCheckAlt,
    bg: "bg-blue-100",
    color: "text-blue-800",
  },
  {
    title: "Successful",
    value: "$39,100",
    icon: FaCheckCircle,
    bg: "bg-green-100",
    color: "text-green-800",
  },
  {
    title: "Expired",
    value: "$3,200",
    icon: FaTimesCircle,
    bg: "bg-red-100",
    color: "text-red-800",
  },
//   {
//     title: "Failed",
//     value: "$3,200",
//     icon: FaTimesCircle,
//     bg: "bg-red-100",
//     color: "text-red-800",
//   },
//   {
//     title: "Pending",
//     value: "$2,930",
//     icon: FaSpinner,
//     bg: "bg-yellow-100",
//     color: "text-yellow-800",
//   },
];

const TransactionOverviewCards = () => {
  return (
    <div className="flex flex-wrap gap-4 pb-7">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div
            key={index}
            className="w-[32%] md:w-full xl:w-[31%] md:mx-auto bg-n-1 dark:bg-n-8 shadow-md hover:shadow-xl transition-shadow duration-300 rounded-2xl p-6 relative overflow-hidden border-1 dark:border-n-1/25"
          >
            <div className="relative z-10">
              <h6 className="text-gray-600 dark:text-n-2 text-sm font-medium">{card.title}</h6>
              <p className="text-4xl font-bold text-gray-900 dark:text-n-2 mt-2">{card.value}</p>
            </div>

            {/* Icon container */}
            <div
              className={`absolute top-4 right-4 w-12 h-12 flex justify-center items-center rounded-xl ${card.bg} ${card.color} z-0 blur-[0.5px] opacity-90`}
            >
              <Icon className={`text-2xl ${Icon === FaSpinner ? "animate-spin" : ""}`} />
            </div>

            {/* Decorative blur */}
            <div
              className={`absolute -bottom-4 -right-4 w-20 h-20 rounded-full ${card.bg} opacity-20 blur-2xl`}
            />
          </div>
        );
      })}
    </div>
  );
};

export default TransactionOverviewCards;