"use client"
import React from 'react';
import AdminLayout from "@/components/Layout/AdminLayout";
import AdminModels from "@/components/Admins/AdminModels";



const AdminModelSelectPage: React.FC = () => {
  return (
    <AdminLayout>
    <AdminModels />
    </AdminLayout>
  );
};

export default AdminModelSelectPage;