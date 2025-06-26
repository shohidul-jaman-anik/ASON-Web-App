import { FaCheckCircle, FaTimesCircle, FaDesktop, FaMobileAlt } from "react-icons/fa";

const loginHistory = [
  {
    date: "2025-04-17",
    time: "10:32 AM",
    ip: "192.168.1.101",
    device: "Desktop",
    browser: "Chrome",
    status: "Success",
  },
  {
    date: "2025-04-16",
    time: "08:14 PM",
    ip: "192.168.1.77",
    device: "Mobile",
    browser: "Safari",
    status: "Failed",
  },
  {
    date: "2025-04-15",
    time: "01:50 PM",
    ip: "192.168.1.52",
    device: "Desktop",
    browser: "Firefox",
    status: "Success",
  },
];

const AdminLoginHistory = () => {
  return (
    <div className="bg-white dark:bg-n-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 my-10">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-n-2 mb-5 mt-1">
        Admin Login History
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left text-gray-600 dark:text-gray-300">
          <thead className="bg-gray-50 dark:bg-n-7 text-gray-600 dark:text-gray-200 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">IP Address</th>
              <th className="px-4 py-3">Device</th>
              <th className="px-4 py-3">Browser</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {loginHistory.map((log, index) => (
              <tr
                key={index}
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-n-6"
              >
                <td className="px-4 py-3">{log.date}</td>
                <td className="px-4 py-3">{log.time}</td>
                <td className="px-4 py-3">{log.ip}</td>
                <td className="px-4 py-3 flex items-center gap-2">
                  {log.device === "Desktop" ? (
                    <FaDesktop className="text-blue-500" />
                  ) : (
                    <FaMobileAlt className="text-green-500" />
                  )}
                  {log.device}
                </td>
                <td className="px-4 py-3">{log.browser}</td>
                <td className="px-4 py-3 font-semibold flex items-center gap-2">
                  {log.status === "Success" ? (
                    <>
                      <FaCheckCircle className="text-green-500" />
                      <span className="text-green-600">Success</span>
                    </>
                  ) : (
                    <>
                      <FaTimesCircle className="text-red-500" />
                      <span className="text-red-600">Failed</span>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminLoginHistory;