"use client";
import { Select, SelectItem, SelectProps } from "@nextui-org/select";
import { FC, ReactNode } from "react";

export interface optionsProps {
  value: string | number | boolean | Date | undefined;
  text: ReactNode;
  description?: ReactNode;
  props?: any;
}

interface DataModel {
  options: optionsProps[];
  name: string;
  defaultSelect?: number;
  itemProps?: any;
}

export type CustomSelectProps = DataModel & SelectProps;

export const CustomSelect: FC<CustomSelectProps> = (props) => {
  const { options, defaultSelect, itemProps, name } = props;

  return (
    <Select
      variant="bordered"
      aria-label="name"
      radius="sm"
      defaultSelectedKeys={
        defaultSelect == undefined
          ? undefined
          : ([options[defaultSelect].value] as any)
      }
      {...props}
    >
      {options.map((e) => (
        <SelectItem
          key={e.value}
          value={e.value}
          variant="flat"
          description={e.description}
          classNames={{
            selectedIcon: "hidden",
          }}
          {...itemProps}
          {...e.props}
        >
          {e.text}
        </SelectItem>
      ))}
    </Select>
  );
};
