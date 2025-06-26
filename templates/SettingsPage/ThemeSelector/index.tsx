import React from 'react';
import ToggleSwitch from './ToggleSwitch';

const ThemeSelector: React.FC = () => {
  return (
    <div className="-mt-0 py-1 md:py-0">
      <div className="mb-6 pb-6 border-b border-n-3 text-h4 lg:mb-4 lg:pb-4 dark:border-n-5">
        Select Your Preferred Theme
      </div>
      <div className="mb-6 text-base-1 text-n-4 dark:text-n-2/75 lg:mb-4">
        Choose a theme that best suits your preferences. You can switch between light and dark modes with the toggle below.
      </div>
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-medium text-n-4 dark:text-n-2">Theme Selection</h2>
        <ToggleSwitch />
      </div>
    </div>
  );
};

export default ThemeSelector;