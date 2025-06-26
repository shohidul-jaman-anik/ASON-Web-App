"use client";

import { useEffect, useState } from "react";
import TransactionOverviewCards from "@/components/Admins/Transaction/TransactionOverviewCards";
import TransactionTableHeader from "@/components/Admins/Transaction/TransactionTableHeader";
import TransactionTable from "@/components/Admins/Transaction/TransactionTable";
import TransactionPagination from "@/components/Admins/Transaction/TransactionPagination";
import TransactionRevenueAnalytics from "@/components/Admins/Transaction/TransactionRevenueAnalytics";
import TransactionDetails from "@/components/Admins/Transaction/TransactionDetails";
import { sampleTransactions } from "@/constants/admin";
import { Button } from "@nextui-org/react";

const sampleUserTransaction = {
  user: {
    name: "John Doe",
    email: "john@example.com",
    avatar: "/avatar.jpg",
  },
  invoiceId: "INV-123456",
  subscriptionId: "SUB-654321",
  startDate: "2025-03-01T00:00:00.000Z",
  endDate: "2026-03-01T00:00:00.000Z",
  paymentMethod: "Credit Card",
  ipAddress: "192.168.0.1",
};

const TransactionPage = () => {
  const [filteredData, setFilteredData] = useState(sampleTransactions);
  const [currentPage, setCurrentPage] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const perPage = 5;

  const totalPages = Math.ceil(filteredData.length / perPage);
  const currentData = filteredData.slice((currentPage - 1) * perPage, currentPage * perPage);

  const handleSearch = (query: string) => {
    const q = query.toLowerCase();
    setFilteredData(
      sampleTransactions.filter(
        (t) =>
          t.user.toLowerCase().includes(q) || t.id.toLowerCase().includes(q)
      )
    );
    setCurrentPage(1);
  };

  const handleFilterStatus = (status: string) => {
    setFilteredData(
      status
        ? sampleTransactions.filter((t) => t.status === status)
        : sampleTransactions
    );
    setCurrentPage(1);
  };

  const handleSort = (key: string) => {
    let sorted = [...filteredData];
    if (key === "amount_asc") sorted.sort((a, b) => a.amount - b.amount);
    if (key === "amount_desc") sorted.sort((a, b) => b.amount - a.amount);
    if (key === "date_asc")
      sorted.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    if (key === "date_desc")
      sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setFilteredData(sorted);
  };

  return (
    <div className="mx-auto flex flex-col gap-8">
        <div className="flex gap-5 w-full justify-between items-center md:-mx-5 md:mb-5 md:px-5 md:pb-5 md:border-b md:border-n-3 dark:md:border-n-5">
        <div className="text-h3 2xl:mb-4 md:text-h6 md:mt-3">Transactions</div>
        <button className="btn-stroke shrink-0 dark:hover:text-n-2">
            Download Report
          </button>
      </div>
      <TransactionOverviewCards />
      <TransactionTableHeader
        onSearch={handleSearch}
        onFilterStatus={handleFilterStatus}
        onSort={handleSort}
      />
      <TransactionTable transactions={currentData} />
      {/* <div className="p-10">
      <div onClick={() => setIsOpen(true)}>
        View Transaction
      </div>

      <TransactionDetails
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        transaction={sampleUserTransaction}
      />
    </div> */}
      <TransactionPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
      <TransactionRevenueAnalytics />
    </div>
  );
};

export default TransactionPage;