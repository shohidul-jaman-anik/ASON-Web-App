"use client";
import Icon from "@/components/Icon";
import Layout from "@/components/Layout";
import ForgotPassword from "@/components/Auth/ForgotPassword";
import ResetPassword from "@/components/Auth/ResetPassword";
import { useState } from "react";

const SignUpPage = () => {
  const [create, setCreate] = useState<boolean>(true);
  return (
    <Layout>
      {/* <button
        className="btn-stroke absolute bottom-20 right-8 z-2 ml-auto -mb-12"
        onClick={() => setCreate(!create)}
      >
        <span className="text-n-7 dark:text-n-2 dark:hover:text-n-2/75">{create ? "Reset Password" : "Send OTP"}</span>
        <Icon name="entry" />
      </button>
      <div className="max-w-[25rem] w-full m-auto py-14 md:pt-20 md:pb-0">
        {create ? <ForgotPassword /> : <ResetPassword />}
      </div> */}

<div className="max-w-[35rem] w-full m-auto py-14 md:pt-20 md:pb-0 ">
<ResetPassword />
      </div>
    </Layout>
  );
};

export default SignUpPage;
