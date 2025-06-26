import React from 'react';
import { User } from "@/hooks/admin/type";

interface DataTableProps {
  users: User[];
  onChangeRole?: (userId: string, newRole: string) => void;
}

const DataTable: React.FC<DataTableProps> = ({ users, onChangeRole }) => {
  const roles = ['User', 'Admin'];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead className="dark:bg-n-8">
          <tr>
            {['Name', 'Role', 'Created At', 'Email', 'Status'].map((header) => (
              <th
                key={header}
                className="px-6 py-7 text-left text-sm font-semibold text-n-7 dark:text-n-2 uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="dark:bg-n-8">
          {users.map((user) => (
            <tr key={user.id} className="transition-colors duration-200">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <img className="h-10 w-10 rounded-full object-cover" src={user.avatar} alt={user.name} />
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-n-7 dark:text-n-2">{user.name}</div>
                  </div>
                </div>
              </td>

              {/* Role Dropdown */}
              <td className="px-6 py-4 whitespace-nowrap text-sm text-n-7 dark:text-n-2">
                <select
                  className="bg-transparent border border-n-3 dark:border-n-5 text-sm rounded px-3 py-[0.4rem] md:py-1 focus:outline-none dark:bg-n-8 dark:text-n-2"
                  value={user.role}
                  // onChange={(e) => onChangeRole?.(user.id, e.target.value)}
                >
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </td>

              <td className="px-6 py-4 whitespace-nowrap text-sm text-n-7 dark:text-n-2">{user.createdAt}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-n-7 dark:text-n-2">{user.email}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    user.status === 'Active'
                      ? 'bg-green-100 text-green-800'
                      : user.status === 'Suspended'
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {user.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
