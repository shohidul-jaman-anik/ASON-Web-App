// "use client";
// import { FC } from "react";
// import { Textarea, TextAreaProps } from "@nextui-org/input";
// import { Controller, useFormContext } from "react-hook-form";

// export const FormTextarea: FC<TextAreaProps> = (props) => {
//   const {
//     control,
//     formState: { errors },
//   } = useFormContext();
//   const name = props.name ?? "";
//   const isError = errors?.[name]?.message ? true : false;
//   const errorMessage = errors?.[name]?.message
//     ? errors?.[name]?.message
//     : undefined;

//   return (
//     <Controller
//       control={control}
//       name={name}
//       render={({ field }) => (
//         <Textarea
//           aria-label={name}
//           minRows={12}
//           maxRows={12}
//           errorMessage={errorMessage ? <>{errorMessage}</> : undefined}
//           isInvalid={isError}
//           {...field}
//           {...props}
//         />
//       )}
//     />
//   );
// };


import { TextAreaProps, Textarea } from "@nextui-org/react";
import { Controller, useFormContext } from "react-hook-form";
import { FC } from "react";
interface DataModel {
  name: string;
  inputProps: TextAreaProps;
  className?: string;
  minRows?: number;
  maxRows?: number;
}

export const FormTextarea: FC<DataModel> = ({
  name,
  inputProps,
  className,
  minRows = 4,
  maxRows = 6,
}) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const isError = errors?.[name]?.message ? true : false;
  const errorMessage = errors?.[name]?.message ? errors?.[name]?.message : "";

  return (
    <div className={className}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Textarea
            variant="faded"
            classNames={{
              input: "!text-n-7 dark:!text-n-2",
              label: "!text-n-7 dark:!text-n-2",
            }}
            aria-label={name}
            labelPlacement="outside"
            minRows={minRows}
            maxRows={maxRows}
            errorMessage={errorMessage == "" ? undefined : <>{errorMessage}</>}
            isInvalid={isError}
            {...field}
            {...inputProps}
          />
        )}
      />
    </div>
  );
};
