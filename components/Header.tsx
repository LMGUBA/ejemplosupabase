
import React from 'react';
import { PlusIcon } from './icons/PlusIcon';

interface HeaderProps {
  onAddTask: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAddTask }) => {
  return (
    <header className="flex items-center justify-between pb-4 border-b-2 border-gray-200">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 tracking-tight">
        Gestor de Tareas
      </h1>
      <button
        onClick={onAddTask}
        className="flex items-center gap-2 px-4 py-2 bg-primary text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition-transform transform hover:scale-105"
      >
        <PlusIcon />
        <span className="hidden sm:inline">Agregar Tarea</span>
      </button>
    </header>
  );
};

export default Header;
