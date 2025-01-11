"use client";
import { FC, useState } from "react";

interface DataModel {
  files: File[];
  setFiles: Function;
  multiple?: boolean;
  inputProps?: React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  >;
  label?: string;
  zoneText?: string;
  className?: {
    body?: string;
    dropzone?: string;
    label?: string;
    input?: string;
  };
}

const SimpleFilePicker: FC<DataModel> = ({
  files,
  setFiles,
  multiple,
  zoneText,
  label,
  className,
  inputProps,
}) => {
  const [dragOver, setDragOver] = useState(false);

  return (
    <div className={`${className?.body}`}>
      {label ? (
        <label
          className={`block mb-2 text-sm font-medium text-grey-90 ${className?.label}`}
        >
          {label}
        </label>
      ) : (
        <></>
      )}

      <label
        htmlFor="dropzone-file"
        aria-checked={dragOver}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragOver(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files) {
            const data = multiple
              ? [...files, ...(e.dataTransfer.files as any)]
              : [e.dataTransfer.files[0]];
            setFiles(data);
          }
        }}
        className={`flex flex-col items-center justify-center w-full h-64 border-2 border-[#aaa] border-dashed rounded-lg cursor-pointer bg-[#eee] hover:bg-[#fafafa] aria-checked:border-[#000] aria-checked:bg-[#fafafa] ${className?.dropzone}`}
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <svg
            className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 20 16"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
            />
          </svg>
          <p className="mb-2 text-sm text-gray-500">
            <span className="font-semibold">Click to upload</span> or drag and
            drop
          </p>
          {zoneText ? (
            <p className="text-xs text-gray-500 ">{zoneText}</p>
          ) : (
            <></>
          )}
        </div>
        <input
          id="dropzone-file"
          type="file"
          className={`hidden ${className?.input}`}
          multiple={multiple}
          {...inputProps}
          onChange={(e) => {
            if (e.target.files) {
              const data = multiple
                ? [...files, ...(e.target.files as any)]
                : [e.target.files[0] as any];
              setFiles(data);
            }
          }}
        />
      </label>
    </div>
  );
};

export default SimpleFilePicker;
