"use client";
import Layout from "@/components/Layout";
import { Button } from "@nextui-org/react";
import React from "react";
import { number, object, string } from "yup";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import FormTextField from "@/components/Input/FormTextField";
import { FormTextarea } from "@/components/Input/FormTextarea";

const PartnerPage = () => {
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
    async (data) => {},
    () => {
      // store.dispatch(showErrorThunk("Please resolve errors"));
    }
  );

  return (
    <Layout>
      <h1 className=" text-foreground text-4xl text-center py-10 font-bold">
        Careers
      </h1>
      <FormProvider {...formMethods}>
        <form onSubmit={submitForm} className="flex gap-12 px-8">
          <div className="flex-[2] flex flex-col gap-5 max-w-xl mx-auto">
            {/* <FormTextField name="name" label="Full Name" />
            <FormTextField name="email" label="Email Address" />
            <FormTextField name="mobile" label="Phone Number" />
            <FormTextarea name="message" label="Enter Message" /> */}
            <FormTextField
                  name="name"
                  inputProps={{
                    label: "Full Name",
                    variant: "bordered",
                    labelPlacement: "inside",
                  }}
                />
                <FormTextField
                  name="email"
                  inputProps={{
                    label: "Email Address",
                    labelPlacement: "inside",
                    variant: "bordered",
                  }}
                />
                <FormTextField
                  name="mobile"
                  inputProps={{
                    label: "Phone Number",
                    labelPlacement: "inside",
                    variant: "bordered",
                  }}
                />
                <FormTextarea
                  name="message"
                  inputProps={{
                    label: "Enter Message",
                    labelPlacement: "inside",
                    variant: "bordered",
                    size: "lg",
                  }}
                />
            <Button color="secondary" className="mt-4" size="lg" type="submit">
              Submit
            </Button>
          </div>
        </form>
      </FormProvider>
    </Layout>
  );
};

export default PartnerPage;
