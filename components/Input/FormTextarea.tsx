"use client";
import { FC } from "react";
import { Textarea, TextAreaProps } from "@nextui-org/input";
import { Controller, useFormContext } from "react-hook-form";

export const FormTextarea: FC<TextAreaProps> = (props) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const name = props.name ?? "";
  const isError = errors?.[name]?.message ? true : false;
  const errorMessage = errors?.[name]?.message
    ? errors?.[name]?.message
    : undefined;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <Textarea
          aria-label={name}
          minRows={12}
          maxRows={12}
          errorMessage={errorMessage ? <>{errorMessage}</> : undefined}
          isInvalid={isError}
          {...field}
          {...props}
        />
      )}
    />
  );
};
