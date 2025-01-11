"use client";
import Layout from "@/components/Layout";
import React from "react";
import { pageContent } from "@/constants/content";

const AboutPage = () => {
  return (
    <Layout>
      <div className="max-w-xl flex flex-col py-10 mx-auto">
        <h3 className="text-3xl text-foreground font-bold">About Us</h3>
        <div className="flex text-foreground pt-2 flex-col static-page-body">
          {pageContent.about.map((e, key) => (
            <div key={key} dangerouslySetInnerHTML={{ __html: e }} />
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
