"use client";
import Layout from "@/components/Layout";
import React from "react";
import { pageContent } from "@/constants/content";

const CookiesPolicyPage = () => {
  return (
      <div className="max-w-2xl flex flex-col py-10 mx-auto">
        <h3 className="text-3xl text-foreground font-bold">Cookies Policy</h3>
        <div className="flex text-foreground pt-2 flex-col static-page-body">
          {pageContent.CookiesPolicy.map((e, key) => (
            <div key={key} dangerouslySetInnerHTML={{ __html: e }} />
          ))}
        </div>
      </div>
  );
};

export default CookiesPolicyPage;
