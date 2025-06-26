"use client"
import React from 'react';
import AdminLayout from "@/components/Layout/AdminLayout";
import TransactionPage from "@/components/Admins/Transaction";



const TransactionMainPage: React.FC = () => {
  return (
    <AdminLayout>
    <TransactionPage />
    </AdminLayout>
  );
};

export default TransactionMainPage;