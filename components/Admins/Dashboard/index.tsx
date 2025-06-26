import { useState } from "react";
import Select from "@/components/Select";
import StatisticsItem from "@/components/Admins/StatisticsItem";
import Chart from "@/components/Chart";
import { statistics } from "@/mocks/statistics";
import { authActivitiesCardData } from "@/constants/admin";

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

type DashboardProps = {};

const Dashboard = ({}: DashboardProps) => {
  const [duration, setDuration] = useState<any>(durations[0]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex w-full justify-between items-center mb-12 md:block md:-mx-5 md:mb-5 md:px-5 md:pb-5 md:border-b md:border-n-3 dark:md:border-n-5">
        <div className="text-h3 2xl:mb-4 md:text-h6">Dashboard</div>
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

      <div className="flex flex-wrap justify-between gap-4 pb-7">
        {authActivitiesCardData.map((e, key) => (
          <StatisticsItem
            key={key}
            title={e.title}
            value={e.value}
            icon={e.icon}
            color={e.color}
            bg={e.bg}
          />
        ))}
      </div>

      <Chart className="-ml-7" items={statistics} />
    </div>
  );
};

export default Dashboard;
