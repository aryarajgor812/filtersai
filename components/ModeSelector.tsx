import React from 'react';
import { PaletteIcon } from './icons/PaletteIcon';
import { EditIcon } from './icons/EditIcon';

interface ModeSelectorProps {
  mode: 'color' | 'edit';
  setMode: (mode: 'color' | 'edit') => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ mode, setMode }) => {
  const baseClasses = "flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-800 focus-visible:ring-cyan-500";
  const activeClasses = "bg-cyan-600 text-white shadow-md";
  const inactiveClasses = "bg-transparent text-gray-300 hover:bg-gray-700/50";

  return (
    <div className="w-full flex p-1 bg-gray-800/70 rounded-xl border border-gray-700/80 backdrop-blur-sm">
      <button
        onClick={() => setMode('color')}
        className={`${baseClasses} ${mode === 'color' ? activeClasses : inactiveClasses}`}
        aria-pressed={mode === 'color'}
      >
        <PaletteIcon className="w-5 h-5" />
        Color Grade
      </button>
      <button
        onClick={() => setMode('edit')}
        className={`${baseClasses} ${mode === 'edit' ? activeClasses : inactiveClasses}`}
        aria-pressed={mode === 'edit'}
      >
        <EditIcon className="w-5 h-5" />
        Edit Mode
      </button>
    </div>
  );
};