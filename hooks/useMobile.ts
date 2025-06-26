import { useEffect } from "react";

const useMobile = (setVisible: (value: boolean) => void, breakpoint: number = 768) => {
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= breakpoint) {
        setVisible(false);
      }
    };

    
    // Attach the event listener
    window.addEventListener("resize", handleResize);
    // Initial check on mount
    handleResize();

    // Cleanup on unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [setVisible, breakpoint]);
};

export default useMobile;
