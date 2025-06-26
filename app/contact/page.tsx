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
    async (data) => {},
    () => {
      // store.dispatch(showErrorThunk("Please resolve errors"));
    }
  );

  return (
    <div>
      <Layout>
      <div>
      <h1 className=" !text-n-7 dark:!text-n-9 text-4xl md:text-2xl text-center py-10 font-bold">
      Send Us A Message
      </h1>
      <FormProvider {...formMethods}>
        <form onSubmit={submitForm} className="flex gap-12 px-8">
          <div className="flex-[2] flex flex-col gap-5 max-w-xl mx-auto">
            {/* <FormTextarea
              name="message"
            /> */}
            <FormTextarea
                  name="message"
                  inputProps={{
                    label: "Enter Message",
                    labelPlacement: "inside",
                    size: "lg",
                    minRows:14,
                    maxRows:14
                  }}
                />
            <Button color="secondary" style={{background: "black"}} className="mt-4 bg-black hover:opacity-75 text-n-2 px-4 md:grow" size="lg" type="submit">
            Submit
            </Button>
          </div>
        </form>
      </FormProvider>
      </div>
    </Layout>
    </div>
  );
};

export default ContactPage;
