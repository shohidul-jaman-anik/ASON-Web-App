// components/TooltipComponent.tsx
import React, { ReactNode } from 'react';
import { Tooltip } from '@nextui-org/react';

interface TooltipComponentProps {
  content: string;
  children: ReactNode;
  placement?: "top" | "bottom" | "left" | "right";
}

const TooltipComponent: React.FC<TooltipComponentProps> = ({
  content,
  children,
  placement = "bottom",
}) => {
  return (
    <Tooltip
      showArrow
      content={content}
      placement={placement}
      classNames={{
        base: [
          // arrow color
          "before:bg-[#000000] dark:before:bg-white",
        ],
        content: [
          "py-2 px-4 shadow-xl rounded-lg",
          "text-white bg-[#000000] text-md font-semibold",
        ],
      }}
    >
      {children}
    </Tooltip>
  );
};

export default TooltipComponent;
