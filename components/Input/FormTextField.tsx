"use client";
import { FC } from "react";
import { Input, InputProps } from "@nextui-org/input";
import { Controller, useFormContext } from "react-hook-form";

const FormTextField: FC<InputProps> = (props) => {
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
      name={name}
      control={control}
      render={({ field }) => (
        <Input
          aria-label={props.name}
          errorMessage={errorMessage ? <>{errorMessage}</> : undefined}
          classNames={{innerWrapper: 'pb-0'}}
          isInvalid={isError}
          {...field}
          {...props}
        />
      )}
    />
  );
};

export default FormTextField;
