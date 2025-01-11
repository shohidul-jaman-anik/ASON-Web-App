import { useEffect } from "react";

const useMobile = (setVisible: (value: boolean) => void, breakpoint: number = 768) => {
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= breakpoint) {
        setVisible(false);
      }
    };

    // Initial check on mount
    handleResize();

    // Attach the event listener
    window.addEventListener("resize", handleResize);

    // Cleanup on unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [setVisible, breakpoint]);
};

export default useMobile;
