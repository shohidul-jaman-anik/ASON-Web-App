import { StatisticsItemProps } from "@/hooks/admin/type";

const StatisticsItem = ({
  title,
  value,
  icon: Icon,
  color,
  bg,
}: StatisticsItemProps) => {
  return (
    <div className="w-[23%] md:w-full lg:w-[48%] md:mx-auto bg-n-1 dark:bg-n-8 shadow-md hover:shadow-xl transition-shadow duration-300 rounded-2xl p-6 relative overflow-hidden border-1 dark:border-n-1/25">
      <div className="relative z-10">
        <h6 className="text-gray-600 dark:text-n-2 text-sm font-medium">{title}</h6>
        <p className="text-4xl font-bold text-gray-900 dark:text-n-2 mt-2">{value}</p>
      </div>

      {/* Icon container */}
      <div
        className={`absolute top-4 right-4 w-12 h-12 flex justify-center items-center rounded-xl ${bg} ${color} z-0 blur-[0.5px] opacity-90`}
      >
        <Icon className="text-2xl" />
      </div>

      {/* Decorative blur in background */}
      <div
        className={`absolute -bottom-4 -right-4 w-20 h-20 rounded-full ${bg} opacity-20 blur-2xl`}
      />
    </div>
  );
};

export default StatisticsItem;
