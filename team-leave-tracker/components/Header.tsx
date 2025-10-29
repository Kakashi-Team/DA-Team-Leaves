
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold leading-tight text-slate-900 dark:text-white">
          Team Leave Tracker
        </h1>
      </div>
    </header>
  );
};

export default Header;
