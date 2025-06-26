"use client";

import Image from "next/image";
import { Button } from "@nextui-org/react";
import { FaFileInvoice, FaDownload } from "react-icons/fa";
import { BsLightningCharge } from "react-icons/bs";

type Props = {
  invoiceUrl?: string; // Stripe invoice link
};

function InvoicePage({ invoiceUrl }: Props) {

  const handleDownload = () => {
    if (invoiceUrl) {
      const link = document.createElement("a");
      link.href = invoiceUrl;
      link.download = "stripe-invoice.pdf";
      link.click();
    }
  };

  const hasInvoice = !!invoiceUrl;

  return (
    <div className="w-full px-4 lg:w-1/2 mx-auto">
      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl shadow-md overflow-hidden">
        <div className="border-b px-6 py-4 flex justify-between items-center">
          <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-2">
            <FaFileInvoice />
            Recent Invoice
          </h3>
        </div>

        {hasInvoice ? (
          <div className="p-6 flex flex-col items-center space-y-4">
            <Image
              src="/invoice-preview.png" // preview image you generate from Stripe or mock
              alt="Invoice Preview"
              width={600}
              height={400}
              className="rounded-lg shadow"
            />
            <a
              href={invoiceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline"
            >
              View Full Invoice
            </a>
            <Button
              onClick={handleDownload}
              color="primary"
              className="flex items-center gap-2"
              startContent={<FaDownload />}
            >
              Download Invoice
            </Button>
          </div>
        ) : (
          <div className="text-center px-6 py-12">
            <div className="mb-6">
              <BsLightningCharge className="mx-auto text-gray-400 dark:text-zinc-500 w-16 h-16" />
            </div>
            <h2 className="text-2xl font-medium text-gray-600 dark:text-gray-300 mb-2">
              No Subscriptions Yet
            </h2>
            <p className="text-gray-500 dark:text-zinc-400 max-w-md mx-auto mb-6">
              You haven’t purchased a plan yet. Choose a plan to get started with awesome features.
            </p>
            <button className="px-4 py-2" >
              Subscribe Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default InvoicePage;
