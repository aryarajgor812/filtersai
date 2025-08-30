import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full p-4 flex justify-center items-center absolute top-0 left-0 z-10">
      <h1 className="text-2xl md:text-3xl font-bold font-playfair text-gray-100 tracking-wide">
        AI Color Grader
      </h1>
    </header>
  );
};