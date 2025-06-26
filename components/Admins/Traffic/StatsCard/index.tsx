type Props = {
    title: string;
    value: string;
    icon: React.ReactNode;
    className?: string;
  };
  
  export default function StatsCard({ title, value, icon, className = "" }: Props) {
    return (
      <div
        className={`p-4 rounded-2xl shadow-md bg-white dark:bg-zinc-900 flex items-center gap-4 ${className}`}
      >
        <div className="text-3xl text-blue-500 dark:text-blue-400">{icon}</div>
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">{value}</h2>
        </div>
      </div>
    );
}  