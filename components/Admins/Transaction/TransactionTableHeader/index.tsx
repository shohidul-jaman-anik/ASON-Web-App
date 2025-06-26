import { useState } from "react";

interface Props {
  onSearch: (query: string) => void;
  onFilterStatus: (status: string) => void;
  onSort: (sortKey: string) => void;
}

const TransactionTableHeader = ({
  onSearch,
  onFilterStatus,
  onSort,
}: Props) => {
  const [search, setSearch] = useState("");

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <input
        type="text"
        placeholder="Search by user or ID..."
        value={search}
        // onChange={(e) => {
        //   setSearch(e.target.value);
        //   onSearch(e.target.value);
        // }}
        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="flex items-center lg:justify-start justify-end gap-3 md:w-full w-[30%]">
        <select
          // onChange={(e) => onFilterStatus(e.target.value)}
          className="px-4 py-3 border border-gray-300 rounded-lg shadow-sm"
        >
          <option value="">All Status</option>
          <option value="success">Success</option>
          <option value="expired">Expired</option>
          {/* <option value="pending">Pending</option> */}
        </select>

        <select
          // onChange={(e) => onSort(e.target.value)}
          className="px-4 py-3 border border-gray-300 rounded-lg shadow-sm"
        >
          <option value="">Sort by</option>
          <option value="date_desc">Date ↓</option>
          <option value="date_asc">Date ↑</option>
          <option value="amount_desc">Amount ↓</option>
          <option value="amount_asc">Amount ↑</option>
        </select>
      </div>
    </div>
  );
};

export default TransactionTableHeader;
