"use client";
import { Select, SelectItem, SelectProps } from "@nextui-org/select";
import { FC, ReactNode } from "react";
import { Controller, useFormContext } from "react-hook-form";

interface optionsProps {
  value: string | number | boolean;
  text: ReactNode;
  props?: any;
}

interface DataModel {
  options: optionsProps[];
  itemProps?: any;
}

export const FormSelect: FC<DataModel & SelectProps> = (props) => {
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
        <Select
          aria-label={name}
          errorMessage={errorMessage ? <>{errorMessage}</> : undefined}
          isInvalid={isError}
          defaultSelectedKeys={
            field.value == undefined ? undefined : [`${field.value}`]
          }
          {...field}
          {...props}
        >
          {props.options.map((e) => (
            <SelectItem
              key={e.value}
              value={e.value}
              classNames={{
                selectedIcon: "hidden",
              }}
              {...props.itemProps}
              {...e.props}
            >
              {e.text}
            </SelectItem>
          ))}
        </Select>
      )}
    />
  );
};
