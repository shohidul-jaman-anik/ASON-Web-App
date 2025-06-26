"use client";
import React from "react";
import AdminLayout from "@/components/Layout/AdminLayout";
import Dashboard from "@/components/Admins/Dashboard";
import AdminLoginHistory from "@/components/Admins/Dashboard/AdminLoginHistory";


const DashboardPage = () => {
  return (
      <AdminLayout>
        <Dashboard />
        <AdminLoginHistory />
      </AdminLayout>
  );
};

export default DashboardPage;









// // components/InvoicePreview.tsx
// import React from "react";
// import { Button } from "@nextui-org/react"; // or use Tailwind styled <button>
// import { DownloadIcon } from "lucide-react"; // or any icon library

// type InvoicePreviewProps = {
//   invoiceUrl: string;
// };

// const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoiceUrl }) => {
//   return (
//     <div className="rounded-2xl border p-4 shadow-md w-full max-w-md mx-auto bg-white">
//       <div className="flex flex-col items-center gap-4">
//         {/* Invoice thumbnail preview or embed iframe */}
//         <iframe
//           src={invoiceUrl}
//           className="w-full h-72 border rounded-xl"
//           title="Stripe Invoice Preview"
//         />

//         {/* Download button */}
//         <a
//           href={invoiceUrl}
//           download
//           target="_blank"
//           rel="noopener noreferrer"
//           className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition"
//         >
//           <DownloadIcon size={20} />
//           Download Invoice
//         </a>
//       </div>
//     </div>
//   );
// };

// export default InvoicePreview;



// // app/settings/page.tsx or wherever you're using it
// import InvoicePreview from "@/components/InvoicePreview";

// export default function SettingsPage() {
//   const invoiceUrl = "https://invoice.stripe.com/i/acct_1L3fcoEWKrisGJtY/...";
  
//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Your Invoice</h1>
//       <InvoicePreview invoiceUrl={invoiceUrl} />
//     </div>
//   );
// }
