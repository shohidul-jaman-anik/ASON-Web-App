"use client";
import Layout from "@/components/Layout";
import { Button } from "@nextui-org/react";
import React from "react";
import { number, object, string } from "yup";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import FormTextField from "@/components/Input/FormTextField";
import { FormTextarea } from "@/components/Input/FormTextarea";

const ContactPage = () => {
  const formSchema = object().shape({
    name: string().required("This field is required"),
    email: string()
      .email("Invalid email address")
      .required("This field is required"),
    mobile: string().matches(/^\+?[1-9]\d{1,14}$/, "Invalid phone number"),
    countryCode: number(),
    message: string().required("This field is required"),
  });

  const formMethods = useForm({
    defaultValues: {
      countryCode: 0,
    },
    resolver: yupResolver(formSchema),
  });

  const { handleSubmit, reset } = formMethods;

  const submitForm = handleSubmit(
    async (data) => { },
    () => {
      // store.dispatch(showErrorThunk("Please resolve errors"));
    }
  );

  return (
    <Layout>
      <App2></App2>
    </Layout>
  );
};


import { Tabs, Tab, Card, CardBody } from "@nextui-org/react";
import PrivacyPolicyPage from "app/privacy-policy/page";
import TermsOfUsePage from "app/terms-of-use/page";
import CookiesPolicyPage from "app/cookies-policy/page";

function App2() {
  return (
    <Card className="!bg-n-1 dark:!bg-n-8">
      <CardBody>
        <div className="flex w-full flex-col m-auto" style={{ justifyContent: "center", marginTop: 40 }}>

          <Tabs aria-label="Options" style={{justifyContent: "center"}}>
            <Tab key="photos" title="Privacy">
              <PrivacyPolicyPage></PrivacyPolicyPage>
            </Tab>
            <Tab key="music" title="Terms">
              <TermsOfUsePage></TermsOfUsePage>
            </Tab>
            <Tab key="videos" title="Cookies">
              <CookiesPolicyPage></CookiesPolicyPage>
            </Tab>
          </Tabs>

        </div>
      </CardBody>
    </Card>
  );
}



export default ContactPage;
