// components/TableHeader.tsx
import React from "react";
import { useState } from "react";
import Select from "@/components/Select";

const durations = [
  {
    id: "0",
    title: "Last 30 days",
  },
  {
    id: "1",
    title: "Last 20 days",
  },
  {
    id: "2",
    title: "Last 10 days",
  },
];

const TableHeader: React.FC = () => {
  const [duration, setDuration] = useState<any>(durations[0]);

  return (
    <div className="flex flex-col  items-center">
      <div className="flex w-full justify-between items-center mb-12 md:block md:-mx-5 md:mb-5 md:px-5 md:pb-5 md:border-b md:border-n-3 dark:md:border-n-5">
        <div className="text-h3 2xl:mb-4 md:text-h6">User Management</div>
        <div className="flex flex-wrap gap-3 items-center">
          <Select
            className="min-w-fit mr-3"
            items={durations}
            value={duration}
            onChange={setDuration}
          />
          <button className="btn-stroke shrink-0 dark:hover:text-n-2">
            Download Report
          </button>
        </div>
      </div>
      <div className="flex flex-col  items-center w-full mb-10">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search user..."
            className="w-full pl-10 dark:bg-transparent pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-n-2 dark:focus:ring-n-7"
          />
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default TableHeader;
