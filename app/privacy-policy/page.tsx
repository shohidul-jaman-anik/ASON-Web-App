"use client";
import Layout from "@/components/Layout";
import React from "react";
import { pageContent } from "@/constants/content";

const PrivacyPolicyPage = () => {
  return (
    <div className="max-w-3xl flex flex-col py-10 mx-auto">
      <h3 className="text-3xl font-bold !text-n-7 dark:!text-n-9">Privacy Policy</h3>
      <div className="flex !text-n-7 dark:!text-n-9 pt-2 flex-col static-page-body">
        {pageContent?.PrivacyPolicy.map((e, key) => (
          <div key={key} dangerouslySetInnerHTML={{ __html: e }} />
        ))}
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
