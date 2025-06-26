import React, { useState, useEffect } from 'react';
import { FaAngleDown } from 'react-icons/fa';
import { useTheme } from 'next-themes';

const ToggleSwitch: React.FC = () => {
  const { theme, setTheme} = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative">
      <select
        id="themeSelect"
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        className="dark:bg-n-7 hover:dark:bg-n-6 appearance-none block min-w-28 rounded-lg sm:rounded-none md:rounded-none lg:rounded-none py-3 px-5 pr-8 leading-tight focus:outline-none hover:bg-[#ECECEC] transition duration-300 ease-in-out cursor-pointer"
      >
        <option value="light" className="text-md">Light</option>
        <option value="dark" className="text-md">Dark</option>
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
        <FaAngleDown className="h-4 w-4" />
      </div>
    </div>
  );
};

export default ToggleSwitch;
