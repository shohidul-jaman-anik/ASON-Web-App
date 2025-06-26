"use client";

import React from "react";
import { FaArrowDown, FaClock, FaChartLine } from "react-icons/fa";

interface CardData {
  title: string;
  value: string;
  icon: React.ElementType;
  color: string;
  bg: string;
}

const cards: CardData[] = [
  {
    title: "Total Visits",
    value: "45,200",
    icon: FaChartLine,
    bg: "bg-green-100",
    color: "text-green-800",
  },
  {
    title: "Bounce Rate",
    value: "38%",
    icon: FaArrowDown,
    bg: "bg-yellow-100",
    color: "text-yellow-800",
  },
  {
    title: "Avg. Visit Duration",
    value: "3m 42s",
    icon: FaClock,
    bg: "bg-blue-100",
    color: "text-blue-800",
  },
];

const TrafficOverviewCards = () => {
  return (
    <div className="flex flex-wrap gap-4 pb-7">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div
            key={index}
            className="w-[32%] md:w-full xl:w-[31%] md:mx-auto bg-white dark:bg-zinc-900 shadow-md hover:shadow-xl transition-shadow duration-300 rounded-2xl p-6 relative overflow-hidden border dark:border-zinc-700"
          >
            <div className="relative z-10">
              <h6 className="text-gray-600 dark:text-zinc-300 text-sm font-medium">
                {card?.title}
              </h6>
              <p className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
                {card?.value}
              </p>
            </div>

            {/* Icon container */}
            <div
              className={`absolute top-4 right-4 w-12 h-12 flex justify-center items-center rounded-xl ${card.bg} ${card.color} z-0 blur-[0.5px] opacity-90`}
            >
              <Icon className="text-2xl" />
            </div>

            {/* Decorative blur circle */}
            <div
              className={`absolute -bottom-4 -right-4 w-20 h-20 rounded-full ${card?.bg} opacity-20 blur-2xl`}
            />
          </div>
        );
      })}
    </div>
  );
};

export default TrafficOverviewCards;