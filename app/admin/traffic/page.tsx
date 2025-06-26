"use client"
import AdminLayout from "@/components/Layout/AdminLayout";
import TrafficOverviewCards from "@/components/Admins/Traffic/TrafficOverviewCards";
import TrafficChart from "@/components/Admins/Traffic/TrafficChart";

export default function TrafficPage() {
  return (
    <AdminLayout>     
    <div className="flex flex-col gap-8">
      <div className="text-h3 2xl:mb-4 md:text-h6">Traffic Overview</div>
      <TrafficOverviewCards />
      <TrafficChart />
    </div>
    </AdminLayout>
  );
}
