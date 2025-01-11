"use client";
import { Chip } from "@nextui-org/chip";
import { Input, InputProps } from "@nextui-org/input";
import { FC, useState } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

const FormTagInput: FC<InputProps> = (props) => {
  const [inputValue, setInputValue] = useState<string>("");
  const name = props.name ?? "";

  const {
    control,
    formState: { errors },
  } = useFormContext();

  const isError = errors?.[name]?.message ? true : false;
  const errorMessage = errors?.[name]?.message
    ? errors?.[name]?.message
    : undefined;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const isEmpty = field.value.length == 0;
        return (
          <Input
            aria-label={name}
            value={inputValue}
            errorMessage={errorMessage == "" ? undefined : <>{errorMessage}</>}
            isInvalid={isError}
            classNames={{
              inputWrapper: isEmpty ? "" : "min-h-unit-12 py-2 h-auto ",
              innerWrapper: isEmpty ? "pb-0" : "flex-col gap-2 pb-0",
            }}
            endContent={
              <div className="flex w-full flex-wrap gap-2">
                {(field.value as any[]).map((e, key) => {
                  return (
                    <Chip
                      size="sm"
                      key={key}
                      onClose={() => {
                        const updatedAmunities = [...field.value];
                        const indexOfValue = updatedAmunities.indexOf(e);
                        updatedAmunities.splice(indexOfValue, 1);
                        field.onChange(updatedAmunities);
                      }}
                    >
                      {e}
                    </Chip>
                  );
                })}
              </div>
            }
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                if (inputValue != '') {
                  const updatedAmunities = [...field.value];
                  updatedAmunities.push(inputValue);
                  field.onChange(updatedAmunities);
                  setInputValue("");
                  e.preventDefault();
                }
              }
            }}
            placeholder={isEmpty ? undefined : props.label as any}
            {...props}
            label={isEmpty ? props.label : undefined}
          />
        );
      }}
    />
  );
};

export default FormTagInput;
