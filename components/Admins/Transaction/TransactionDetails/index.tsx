// components/Admins/TransactionDetails.tsx
"use client";

import React from "react";
import { Modal, ModalBody, ModalContent, ModalHeader, ModalFooter, Button, User } from "@nextui-org/react";
import { MdOutlinePayment } from "react-icons/md";
import { RiFilePaper2Line } from "react-icons/ri";
import { FiCalendar } from "react-icons/fi";
import { BiNetworkChart } from "react-icons/bi";

interface TransactionDetailsProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: {
    user: {
      name: string;
      email: string;
      avatar: string;
    };
    invoiceId: string;
    subscriptionId: string;
    startDate: string;
    endDate: string;
    paymentMethod: string;
    ipAddress?: string;
  } | null;
}

const TransactionDetails: React.FC<TransactionDetailsProps> = ({ isOpen, onClose, transaction }) => {
  if (!transaction) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="3xl" isDismissable={true} className="z-[9999]">
      <ModalContent className="bg-white dark:bg-black/90 rounded-2xl shadow-xl p-6">
        <ModalHeader className="text-xl font-semibold mb-2 border-b border-default-200 dark:border-default-100 pb-3">
          Transaction Details
        </ModalHeader>
        <ModalBody className="space-y-4 overflow-y-auto max-h-[70vh] px-1">
          <div className="flex items-center gap-4">
            <User 
              name={transaction.user.name} 
              description={transaction.user.email} 
              avatarProps={{ src: transaction.user.avatar }} 
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4 text-sm">
            <DetailItem icon={<RiFilePaper2Line />} title="Invoice ID" value={transaction.invoiceId} />
            <DetailItem icon={<BiNetworkChart />} title="Subscription ID" value={transaction.subscriptionId} />
            <DetailItem icon={<FiCalendar />} title="Plan Start Date" value={new Date(transaction.startDate).toLocaleDateString()} />
            <DetailItem icon={<FiCalendar />} title="Plan End Date" value={new Date(transaction.endDate).toLocaleDateString()} />
            <DetailItem icon={<MdOutlinePayment />} title="Payment Method" value={transaction.paymentMethod} />
            {transaction.ipAddress && <DetailItem icon={<BiNetworkChart />} title="IP Address" value={transaction.ipAddress} />}
          </div>
        </ModalBody>
        <ModalFooter>
          <Button onClick={onClose} className="bg-black text-white hover:opacity-80 rounded-xl px-6 py-2 text-sm">
            Close
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default TransactionDetails;

const DetailItem = ({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) => (
  <div className="bg-default-100/60 dark:bg-default-50/10 rounded-xl p-4 flex items-start gap-3 shadow-sm">
    <div className="text-xl text-primary shrink-0 mt-1">{icon}</div>
    <div>
      <div className="text-xs font-medium text-default-600 dark:text-default-400 mb-1">{title}</div>
      <div className="text-sm font-semibold text-default-800 dark:text-white break-all">{value}</div>
    </div>
  </div>
);